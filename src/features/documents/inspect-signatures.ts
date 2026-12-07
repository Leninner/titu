import type { Certificate } from 'pkijs'
import { issuerEntity, validCedula } from '../../domain/signatures'
import type { ElectronicSignature } from '../../domain/types'

const timestampToken = '1.2.840.113549.1.9.16.1.4'
const signingTime = '1.2.840.113549.1.9.5'
const commonName = '2.5.4.3'
const organization = '2.5.4.10'
const serialNumber = '2.5.4.5'
const latin1 = new TextDecoder('latin1')

type Name = Certificate['subject']
const attribute = (name: Name, type: string) =>
  name.typesAndValues.find((item) => item.type === type)?.value.valueBlock.value as string | undefined

// Ecuadorian entities keep the cédula in a private extension ending in .3.1; others use the subject serial number.
function cedulaOf(certificate: Certificate) {
  const candidates = [
    ...(certificate.extensions ?? [])
      .filter((extension) => /^1\.3\.6\.1\.4\.1\.\d+\.3\.1$/.test(extension.extnID))
      .map((extension) => latin1.decode(extension.extnValue.valueBlock.valueHexView)),
    attribute(certificate.subject, serialNumber) ?? '',
  ]
  return candidates.flatMap((text) => text.match(/\d{10}/g) ?? []).find(validCedula)
}

// D:YYYYMMDDHHmmSS+HH'mm'
function pdfDate(text: string) {
  const match = /\/M\s*\(D:(\d{4})(\d\d)(\d\d)(\d\d)?(\d\d)?(\d\d)?([Zz+-])?(\d\d)?'?(\d\d)?/.exec(text)
  if (!match) return undefined
  const [, year, month, day, hour = '00', minute = '00', second = '00', sign, offsetHour = '00', offsetMinute = '00'] = match
  const zone = sign === '+' || sign === '-' ? `${sign}${offsetHour}:${offsetMinute}` : 'Z'
  const date = new Date(`${year}-${month}-${day}T${hour}:${minute}:${second}${zone}`)
  return Number.isNaN(date.getTime()) ? undefined : date
}

function hexBytes(text: string) {
  const hex = text.replace(/[^0-9a-f]/gi, '')
  const bytes = new Uint8Array(hex.length >> 1)
  for (let index = 0; index < bytes.length; index++) bytes[index] = parseInt(hex.slice(index * 2, index * 2 + 2), 16)
  return bytes
}

// Reads every electronic signature of a PDF: who signed, who issued the certificate and whether it still holds.
export async function inspectSignatures(file: Blob): Promise<ElectronicSignature[]> {
  const bytes = new Uint8Array(await file.arrayBuffer())
  const text = latin1.decode(bytes)
  const ranges = [...text.matchAll(/\/ByteRange\s*\[\s*(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*\]/g)]
  if (!ranges.length) return []
  const [{ fromBER }, { ContentInfo, SignedData }] = await Promise.all([import('asn1js'), import('pkijs')])
  const signatures: ElectronicSignature[] = []
  for (const range of ranges) {
    const [start, length, resume, rest] = range.slice(1).map(Number)
    const gap = start + length
    if (gap >= resume || resume + rest > bytes.length) continue
    try {
      const der = hexBytes(text.slice(gap, resume))
      const parsed = fromBER(der.buffer)
      if (parsed.offset === -1) continue
      const signedData = new SignedData({ schema: new ContentInfo({ schema: parsed.result }).content })
      if (signedData.encapContentInfo.eContentType === timestampToken) continue
      const data = new Uint8Array(length + rest)
      data.set(bytes.subarray(start, gap))
      data.set(bytes.subarray(resume, resume + rest), length)
      // The signature dictionary surrounds its contents, so its date sits just before or after the gap.
      const dictionaryDate = pdfDate(text.slice(Math.max(0, gap - 2000), gap)) ?? pdfDate(text.slice(resume, resume + 2000))
      for (const [index, signer] of signedData.signerInfos.entries()) {
        let intact = false
        let certificate: Certificate | null | undefined
        try {
          const result = await signedData.verify({ signer: index, data: data.buffer, checkChain: false, extendedMode: true })
          intact = !!result.signatureVerified
          certificate = result.signerCertificate
        } catch (failure) {
          certificate = (failure as { signerCertificate?: Certificate | null }).signerCertificate
        }
        const attributeTime = signer.signedAttrs?.attributes
          .find((item) => item.type === signingTime)?.values[0] as { toDate?: () => Date } | undefined
        const signedAt = attributeTime?.toDate?.() ?? dictionaryDate
        const issuerName = certificate
          ? [attribute(certificate.issuer, commonName), attribute(certificate.issuer, organization)].filter(Boolean).join(' · ')
          : ''
        const entity = issuerEntity(issuerName)
        signatures.push({
          signer: (certificate && attribute(certificate.subject, commonName)) || 'Firmante desconocido',
          cedula: certificate ? cedulaOf(certificate) : undefined,
          issuer: entity ?? (issuerName || 'Emisor desconocido'),
          accredited: !!entity,
          signedAt: signedAt?.toISOString(),
          intact,
          // Without a signing date there is nothing to compare the certificate against.
          certificateValid: !certificate || !signedAt ||
            (certificate.notBefore.value <= signedAt && signedAt <= certificate.notAfter.value),
        })
      }
    } catch {
      signatures.push({ signer: 'Firma ilegible', issuer: 'Emisor desconocido', accredited: false, intact: false, certificateValid: true })
    }
  }
  return signatures
}

export const pdfSignatures = async (file: Blob, name: string) =>
  /\.pdf$/i.test(name) ? inspectSignatures(file).catch(() => undefined) : undefined
