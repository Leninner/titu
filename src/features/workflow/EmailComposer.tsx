import { useState } from 'react'
import { Check, Copy, Paperclip } from 'lucide-react'
import { useWorkspace } from '../../app/WorkspaceContext'
import type { TaskRecord, WorkflowDefinition } from '../../domain/types'
import { sendsZip } from '../../domain/workflow'
import { buildSubmissionEmail } from '../../domain/submission-email'

export function EmailComposer({
  definition,
  task,
}: {
  definition: WorkflowDefinition
  task: TaskRecord
}) {
  const { workspace, run } = useWorkspace()
  const [copyReceipt, setCopyReceipt] = useState({ part: '', content: '' })
  const [customBody, setCustomBody] = useState<{ body: string; original: string } | null>(null)
  const email = buildSubmissionEmail(definition, task, workspace)
  const body = customBody?.body ?? email.body
  const recipient = email.to
  const fileName = email.fileName
  const content = `${email.subject}\n${body}`
  const copied = copyReceipt.content === content ? copyReceipt.part : ''
  const copy = (part: string, text: string) =>
    void run(async () => {
      await navigator.clipboard.writeText(text)
      setCopyReceipt({ part, content })
    })
  return (
    <section className="email-composer" aria-label="Tu correo, preparado">
      <div className="email-meta">
        {recipient && (
          <div>
            <span>Para</span>
            <strong>{recipient}</strong>
            <button
              className="icon-button"
              title="Copiar destinatario"
              aria-label="Copiar destinatario"
              onClick={() => copy('to', recipient)}
            >
              {copied === 'to' ? <Check size={15} /> : <Copy size={15} />}
            </button>
          </div>
        )}
        <div>
          <span>Asunto</span>
          <strong>{email.subject}</strong>
          <button
            className="icon-button"
            title="Copiar asunto"
            aria-label="Copiar asunto"
            onClick={() => copy('subject', email.subject)}
          >
            {copied === 'subject' ? <Check size={15} /> : <Copy size={15} />}
          </button>
        </div>
        {fileName && (
          <div>
            <span>Archivo</span>
            <strong>{fileName}</strong>
            <button
              className="icon-button"
              title="Copiar nombre del archivo"
              aria-label="Copiar nombre del archivo"
              onClick={() => copy('fileName', fileName)}
            >
              {copied === 'fileName' ? <Check size={15} /> : <Copy size={15} />}
            </button>
          </div>
        )}
      </div>
      <div className="email-body-head">
        <span>Mensaje</span>
        {customBody !== null && (
          <button type="button" className="text-button" onClick={() => setCustomBody(null)}>
            Restablecer
          </button>
        )}
        <button
          type="button"
          className="icon-button"
          title="Copiar mensaje"
          aria-label="Copiar mensaje"
          onClick={() => copy('body', body)}
        >
          {copied === 'body' ? <Check size={15} /> : <Copy size={15} />}
        </button>
      </div>
      <label className="email-body">
        <span className="visually-hidden">Mensaje de correo</span>
        <textarea
          value={body}
          onChange={(event) =>
            setCustomBody({
              body: event.target.value,
              original: customBody?.original ?? email.body,
            })
          }
          rows={13}
        />
      </label>
      {customBody && customBody.original !== email.body && (
        <p className="notice">
          Los datos o archivos cambiaron. Revisa tu mensaje editado o restablece el borrador para
          actualizarlo.
        </p>
      )}
      <div className="email-attachments">
        <Paperclip size={15} />
        <span>
          {email.attachmentCount
            ? `${email.attachmentCount} documentos seleccionados`
            : 'Todavía no seleccionaste documentos'}
        </span>
        <small>{sendsZip(definition) ? 'Adjunta el ZIP manualmente' : 'Adjunta el PDF, sin comprimir'}</small>
      </div>
    </section>
  )
}
