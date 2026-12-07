import type { DocumentVersion, ElectronicSignature, StudentProfile } from './types'

// Entities accredited in Ecuador to issue electronic signature certificates, matched by issuer name.
const accreditedIssuers: [pattern: RegExp, name: string][] = [
  [/BANCO CENTRAL DEL ECUADOR/, 'Banco Central del Ecuador'],
  [/SECURITY ?DATA/, 'Security Data'],
  [/CONSEJO DE LA JUDICATURA/, 'Consejo de la Judicatura'],
  [/REGISTRO CIVIL|DIGERCIC/, 'Registro Civil'],
  [/\bANF\b/, 'ANF AC'],
  [/UANATACA/, 'Uanataca'],
  [/LAZZATE/, 'Lazzate'],
  [/DATIL/, 'Datil'],
  [/ARGOSDATA/, 'Argosdata'],
  [/FIRMA ?SEGURA/, 'FirmaSegura'],
  [/ALPHA ?TECHNOLOGIES/, 'Alpha Technologies'],
  [/CORPNEWBEST/, 'Corpnewbest'],
  [/ECLIPSOFT/, 'Eclipsoft'],
]

const plain = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase()

export function issuerEntity(issuerName: string) {
  const name = plain(issuerName)
  return accreditedIssuers.find(([pattern]) => pattern.test(name))?.[1]
}

export function validCedula(value: string) {
  if (!/^\d{10}$/.test(value)) return false
  const digits = [...value].map(Number)
  const province = digits[0] * 10 + digits[1]
  if (!((province >= 1 && province <= 24) || province === 30) || digits[2] > 5) return false
  const sum = digits.slice(0, 9).reduce((total, digit, index) => {
    const product = index % 2 ? digit : digit * 2
    return total + (product > 9 ? product - 9 : product)
  }, 0)
  return (10 - (sum % 10)) % 10 === digits[9]
}

export const signatureProblem = (signature: ElectronicSignature) =>
  !signature.intact
    ? 'El documento cambió después de firmarse o la firma está dañada'
    : !signature.certificateValid
    ? 'El certificado no estaba vigente en la fecha de la firma'
    : undefined

export const invalidSignatures = (version: Pick<DocumentVersion, 'signatures'>) =>
  (version.signatures ?? []).filter((signature) => signatureProblem(signature))

export const hasValidSignature = (version: Pick<DocumentVersion, 'signatures'>) =>
  !!version.signatures?.length && !invalidSignatures(version).length

// A broken electronic signature outweighs the manual "Tiene firmas" mark.
export const countsAsSigned = (version: Pick<DocumentVersion, 'signatures' | 'signatureStatus'>) =>
  version.signatureStatus === 'reported-signed' && !invalidSignatures(version).length

export function isStudentSignature(signature: ElectronicSignature, profile: StudentProfile | null) {
  if (!profile) return false
  if (signature.cedula && profile.cedula) return signature.cedula === profile.cedula
  const signer = new Set(plain(signature.signer).split(/\s+/))
  const names = plain(profile.nombres).split(/\s+/).filter(Boolean)
  return names.length > 1 && names.every((word) => signer.has(word))
}
