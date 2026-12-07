import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { inspectSignatures } from '../../src/features/documents/inspect-signatures'
import { countsAsSigned, hasValidSignature, isStudentSignature, issuerEntity, validCedula } from '../../src/domain/signatures'
import { newProfile } from '../../src/domain/types'

const signed = readFileSync('tests/fixtures/signatures/signed.pdf')

it('lee firmante, cédula, emisor y validez de un PDF firmado electrónicamente', async () => {
  const signatures = await inspectSignatures(new Blob([signed]))
  expect(signatures).toHaveLength(1)
  expect(signatures[0]).toMatchObject({
    signer: 'ESTUDIANTE DE PRUEBA PEREZ LOPEZ',
    cedula: '1710034065',
    issuer: 'Security Data',
    accredited: true,
    intact: true,
    certificateValid: true,
  })
  expect(signatures[0].signedAt).toMatch(/^\d{4}-/)
  expect(hasValidSignature({ signatures })).toBe(true)
  expect(isStudentSignature(signatures[0], { ...newProfile(), cedula: '1710034065' })).toBe(true)
  expect(isStudentSignature(signatures[0], { ...newProfile(), cedula: '1850994623' })).toBe(false)
})

it('marca como inválida la firma de un PDF modificado después de firmarse', async () => {
  const altered = new Uint8Array(signed)
  altered[altered.indexOf(0x37, 5)] = 0x34 // %PDF-1.7 -> %PDF-1.4
  const signatures = await inspectSignatures(new Blob([altered]))
  expect(signatures[0]).toMatchObject({ signer: 'ESTUDIANTE DE PRUEBA PEREZ LOPEZ', intact: false })
  expect(hasValidSignature({ signatures })).toBe(false)
  expect(countsAsSigned({ signatures, signatureStatus: 'reported-signed' })).toBe(false)
})

it('no encuentra firmas en un PDF sin firmar', async () => {
  expect(await inspectSignatures(new Blob(['%PDF-1.7\n%%EOF']))).toEqual([])
})

it('reconoce entidades acreditadas y cédulas válidas', () => {
  expect(issuerEntity('AC BANCO CENTRAL DEL ECUADOR')).toBe('Banco Central del Ecuador')
  expect(issuerEntity('Autoridad de Certificación Desconocida')).toBeUndefined()
  expect(validCedula('1710034065')).toBe(true)
  expect(validCedula('0000123456')).toBe(false)
})
