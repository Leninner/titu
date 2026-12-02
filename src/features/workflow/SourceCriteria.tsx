import { ExternalLink, FileText, FileType, Sheet } from 'lucide-react'
import { catalog } from '../../catalog'
import { sources } from '../../catalog/sources'
import { shortDate } from '../calendar/short-date'

// Institutional files arrive as "ANEXO1_SOLICITUD MODALIDAD"; show them as "Anexo 1 · solicitud modalidad".
function readable(name: string) {
  const spaced = name.replace(/_/g, ' ').replace(/\s+/g, ' ').trim()
  const cased = spaced === spaced.toUpperCase() ? spaced.toLowerCase() : spaced
  const anexo = cased.replace(/^anexo\s*(\d+[a-z]?)\s*/i, (_, number: string) => `Anexo ${number.toUpperCase()} · `)
  return anexo.charAt(0).toUpperCase() + anexo.slice(1)
}

function fileParts(name: string) {
  const segments = name.split('/')
  const file = segments.pop() ?? name
  const dot = file.lastIndexOf('.')
  return {
    folder: segments.join(' › ').replace(/^\d+\.\s*/, ''),
    title: readable(dot > 0 ? file.slice(0, dot) : file),
    extension: dot > 0 ? file.slice(dot + 1).toLowerCase() : '',
  }
}

const extensionIcon = (extension: string) =>
  extension === 'pdf' ? FileText : extension.startsWith('xls') ? Sheet : FileType

export function SourceCriteria({ sourceIds }: { sourceIds: string[] }) {
  const reviewed = sources.find((source) => sourceIds.includes(source.id))?.version
  return (
    <div className="source-criteria">
      <ul className="source-list">
        {sourceIds.map((id) => {
          const source = sources.find((item) => item.id === id)
          if (!source) return <li key={id} className="source-item"><span className="source-code">{id}</span></li>
          const { folder, title, extension } = fileParts(source.name)
          const Icon = extensionIcon(extension)
          return (
            <li key={id}>
              <a
                className="source-item"
                href={`${import.meta.env.BASE_URL}${source.excerptUrl.replace(/^\//, '')}`}
                target="_blank"
                rel="noreferrer"
              >
                <span className={`source-icon is-${extension || 'file'}`} aria-hidden="true"><Icon size={18} /></span>
                <span className="source-copy">
                  <strong>{title}</strong>
                  <span>{folder || 'Unidad de Titulación'}</span>
                </span>
                <span className="source-code">{id}</span>
                <ExternalLink size={15} aria-hidden="true" className="source-open" />
              </a>
            </li>
          )
        })}
      </ul>
      {reviewed && <p className="source-reviewed">Revisadas el {shortDate(reviewed)}. Confirma los destinatarios antes de enviar.</p>}
      <details className="source-conflicts">
        <summary>Cuando las fuentes no coinciden ({catalog.conflicts.length})</summary>
        <dl>
          {catalog.conflicts.map((conflict) => (
            <div key={conflict.id}>
              <dt>{conflict.evidence}</dt>
              <dd>{conflict.decision}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  )
}
