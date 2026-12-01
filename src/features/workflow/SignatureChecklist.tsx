import { Check, CheckCheck, RotateCcw } from 'lucide-react'
import type { Requirement, TaskRecord } from '../../domain/types'
import { RequestButton } from './RequestButton'

const withoutNumber = (label: string) => label.replace(/^\d+\.\s*/, '')

export function SignatureChecklist({
  signatures,
  task,
  anchorPrefix,
  onChange,
}: {
  signatures: Requirement[]
  task: TaskRecord
  anchorPrefix: string
  onChange: (checks: Record<string, boolean>) => void
}) {
  const signed = (requirement: Requirement) => task.requirementChecks[requirement.id] === true
  const done = signatures.filter(signed).length
  const complete = done === signatures.length
  const next = signatures.find((requirement) => !signed(requirement))
  const markAll = (value: boolean) =>
    onChange(Object.fromEntries(signatures.map((requirement) => [requirement.id, value])))
  return (
    <section className={`signature-list ${complete ? 'is-complete' : ''}`} aria-label="Firmas del trabajo">
      <header className="signature-list-head">
        <h3>
          Firmas <span>{done} de {signatures.length}</span>
        </h3>
        <button type="button" className="signature-all" onClick={() => markAll(!complete)}>
          {complete
            ? <><RotateCcw size={14} aria-hidden="true" /> Desmarcar todas</>
            : <><CheckCheck size={15} aria-hidden="true" /> Marcar todas</>}
        </button>
      </header>
      <div className="signature-progress" aria-hidden="true">
        <span style={{ width: `${Math.round((done / signatures.length) * 100)}%` }} />
      </div>
      <ol>
        {signatures.map((requirement, index) => {
          const isSigned = signed(requirement)
          const state = isSigned ? 'is-done' : requirement === next ? 'is-next' : ''
          return (
            <li key={requirement.id} id={`${anchorPrefix}-${requirement.id}`} className={`signature-row ${state}`}>
              <label>
                <input
                  type="checkbox"
                  className="visually-hidden"
                  aria-label={requirement.label}
                  checked={isSigned}
                  onChange={(event) => onChange({ [requirement.id]: event.target.checked })}
                />
                <span className="signature-mark" aria-hidden="true">
                  {isSigned ? <Check size={16} strokeWidth={3} /> : index + 1}
                </span>
                <span className="signature-copy">
                  <strong>{withoutNumber(requirement.label)}</strong>
                  {requirement.detail && <span>{requirement.detail}</span>}
                </span>
              </label>
              <span className="signature-row-side">
                <span className="signature-state">
                  {isSigned ? 'Firmó' : requirement === next ? 'Sigue' : 'Pendiente'}
                </span>
                {(requirement.template || requirement.requestEmail) && <RequestButton requirement={requirement} />}
              </span>
            </li>
          )
        })}
      </ol>
      <p className="signature-list-note">
        Una firma a la vez y en este orden, siempre sobre la última versión firmada.
      </p>
    </section>
  )
}
