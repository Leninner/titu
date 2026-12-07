import { useEffect } from 'react'
import { ShieldAlert, ShieldCheck, ShieldQuestion } from 'lucide-react'
import { useWorkspace } from '../../app/WorkspaceContext'
import { fileKind } from '../../components/FileTile'
import { invalidSignatures, isStudentSignature, signatureProblem } from '../../domain/signatures'
import type { DocumentVersion } from '../../domain/types'
import { repository } from '../../storage/repository'

const inspecting = new Set<string>()
const dateFormat = new Intl.DateTimeFormat('es-EC', { day: 'numeric', month: 'short', year: 'numeric' })

// Files stored before signatures were read get inspected the first time they are shown.
function useInspection(version: DocumentVersion, enabled: boolean) {
  useEffect(() => {
    if (!enabled || inspecting.has(version.id)) return
    inspecting.add(version.id)
    void (async () => {
      const blob = await repository.getBlob(version.blobId)
      if (!blob) return
      const { inspectSignatures } = await import('./inspect-signatures')
      await repository.saveSignatures(version.id, await inspectSignatures(blob))
    })().catch(() => inspecting.delete(version.id))
  }, [version.id, version.blobId, enabled])
}

export function SignaturePanel({
  version,
  required,
  expectsStudent,
}: {
  version: DocumentVersion
  // The requirement asks for signatures, so their absence is worth a line.
  required?: boolean
  // The student writes and signs this document.
  expectsStudent?: boolean
}) {
  const { workspace } = useWorkspace()
  const pdf = fileKind(version) === 'pdf'
  const signatures = version.signatures
  useInspection(version, pdf && !signatures)
  if (!pdf) return null
  if (!signatures)
    return required ? <p className="sig-panel is-none">Revisando firma electrónica…</p> : null
  if (!signatures.length)
    return required ? (
      <p className="sig-panel is-none">
        <ShieldQuestion size={15} aria-hidden="true" />
        Sin firma electrónica. Si está firmado a mano, marca la casilla de firmas.
      </p>
    ) : null
  const invalid = invalidSignatures(version).length
  const unrecognized = signatures.some((signature) => !signature.accredited)
  const missingStudent = expectsStudent && !!workspace.profile?.cedula &&
    !signatures.some((signature) => isStudentSignature(signature, workspace.profile))
  const tone = invalid ? 'is-invalid' : unrecognized || missingStudent ? 'is-warning' : 'is-valid'
  const Icon = invalid ? ShieldAlert : ShieldCheck
  const count = signatures.length
  const title = invalid
    ? count === 1 ? 'Firma electrónica inválida' : `${invalid} de ${count} firmas electrónicas inválidas`
    : count === 1 ? 'Firma electrónica válida' : `${count} firmas electrónicas válidas`
  return (
    <section className={`sig-panel ${tone}`} role={invalid ? 'alert' : undefined} aria-label="Firmas electrónicas">
      <h5>
        <Icon size={16} aria-hidden="true" /> {title}
      </h5>
      <ul>
        {signatures.map((signature, index) => {
          const problem = signatureProblem(signature)
          return (
            <li key={`${signature.signer}-${index}`} className={problem ? 'is-invalid' : ''}>
              <span className="sig-signer">
                <strong>{signature.signer}</strong>
                {isStudentSignature(signature, workspace.profile) && <span className="sig-tag">Tu firma</span>}
              </span>
              <span className="sig-meta">
                {signature.issuer}
                {signature.signedAt && ` · ${dateFormat.format(new Date(signature.signedAt))}`}
              </span>
              {problem && <span className="sig-problem">{problem}. Vuelve a firmar el documento original.</span>}
              {!problem && !signature.accredited && (
                <span className="sig-caution">El emisor no figura entre las entidades acreditadas en Ecuador.</span>
              )}
            </li>
          )
        })}
      </ul>
      {missingStudent && <p className="sig-caution">Ninguna firma coincide con tu cédula.</p>}
    </section>
  )
}
