import { ArrowRight, CalendarClock, CircleCheckBig, FileUp, Hourglass, ListChecks, type LucideIcon } from 'lucide-react'
import { pendingLabel } from '../../domain/home-overview'
import type { ProcessNode } from '../../domain/process-map'
import { shortDate } from '../calendar/short-date'
import { StageIcon, statusIcons, statusText } from './workflow-icons'
import '../../styles/home-focus.css'

const taskHref = (node: ProcessNode) => `#/proceso/${node.definition.id}`
const visibleMissing = 3

function urgencyOf(node?: ProcessNode) {
  const reminder = node?.reminder
  if (!node?.event || !reminder || node.status === 'done') return 'is-calm'
  if (reminder.expired || reminder.daysRemaining <= 2) return 'is-urgent'
  return reminder.daysRemaining <= 7 ? 'is-soon' : 'is-calm'
}

function Countdown({ node }: { node: ProcessNode }) {
  const event = node.event
  const reminder = node.reminder
  if (!event || !reminder) return null
  const days = reminder.daysRemaining
  const [value, unit] = reminder.expired
    ? ['!', 'Venció']
    : days === 0 ? ['Hoy', ''] : days === 1 ? ['1', 'día'] : [String(days), 'días']
  return (
    <div className="focus-countdown">
      <span className="focus-countdown-label"><CalendarClock size={15} aria-hidden="true" /> {reminder.expired ? 'Fecha vencida' : 'Quedan'}</span>
      <strong className="focus-countdown-value">{value}<small>{unit}</small></strong>
      <span className="focus-countdown-event">
        {shortDate(event.endDate ?? event.startDate)} · {event.title}
      </span>
    </div>
  )
}

// Missing items arrive as "Adjuntar: X" or "Resultado pendiente: X"; the prefix becomes the icon.
function missingItem(text: string): { Icon: LucideIcon; label: string } {
  const [prefix, ...rest] = text.split(': ')
  const label = rest.join(': ') || text
  if (prefix === 'Adjuntar') return { Icon: FileUp, label }
  if (/^Resultado pendiente/.test(prefix)) return { Icon: Hourglass, label }
  return { Icon: ListChecks, label: text }
}

function Missing({ node }: { node: ProcessNode }) {
  if (!node.missing.length) return null
  const hidden = node.missing.length - visibleMissing
  return (
    <ul className="focus-missing" aria-label="Lo que falta">
      {node.missing.slice(0, visibleMissing).map((item) => {
        const { Icon, label } = missingItem(item)
        return (
          <li key={item}>
            <a href={taskHref(node)} title={item}>
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
            </a>
          </li>
        )
      })}
      {hidden > 0 && <li className="focus-missing-more">+{hidden} más</li>}
    </ul>
  )
}

export function FocusCard({ node, completed, total, ticks }: {
  node?: ProcessNode
  completed: number
  total: number
  ticks: boolean[]
}) {
  const waiting = node?.status === 'waiting'
  const percent = total ? Math.round((completed / total) * 100) : 0
  return (
    <section className={`focus-hero ${urgencyOf(node)}`} aria-label="Tu próximo trámite">
      <div className="focus-main">
        <span className="focus-icon" aria-hidden="true">
          {node ? <StageIcon stage={node.definition.stage} size={26} /> : <CircleCheckBig size={26} />}
        </span>
        <div className="focus-heading">
          <h2>{node?.definition.title ?? 'Todo al día'}</h2>
          <p className="focus-state">
            {waiting ? <Hourglass size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
            <span>{node ? (waiting ? 'Esperando respuesta' : 'Tu siguiente paso') : 'No tienes trámites pendientes'}</span>
          </p>
        </div>
      </div>
      {node && <Countdown node={node} />}
      {node && !waiting && (
        <div className="focus-todo">
          <p className="focus-todo-count">{node.missing.length ? pendingLabel(node.missing.length) : 'Los requisitos están registrados'}</p>
          <Missing node={node} />
        </div>
      )}
      <a className="focus-cta" href={node ? taskHref(node) : '#/documentos'}>
        {node ? (waiting ? 'Ver seguimiento' : 'Continuar trámite') : 'Ver documentos'}
        <ArrowRight size={18} aria-hidden="true" />
      </a>
      <div className="focus-progress">
        <span className="focus-progress-text">
          <strong>{completed}</strong> de {total} etapas · {percent} %
        </span>
        <div className="focus-progress-track" aria-hidden="true">
          {ticks.map((done, index) => <i key={index} className={done ? 'is-done' : ''} />)}
        </div>
      </div>
    </section>
  )
}

function progressText(node: ProcessNode) {
  if (node.status === 'waiting') return undefined
  if (!node.documents.total) return pendingLabel(node.missing.length)
  return `${node.documents.done}/${node.documents.total} docs`
}

export function CurrentTasks({ nodes }: { nodes: ProcessNode[] }) {
  if (!nodes.length) return null
  return (
    <section className="home-current" aria-label="En curso">
      <h2>En curso</h2>
      <div className="current-cards">
        {nodes.map((node) => {
          const Status = statusIcons[node.status]
          return (
            <a key={node.definition.id} className={`current-card is-${node.status}`} href={taskHref(node)}>
              <span className="current-card-icon">
                <StageIcon stage={node.definition.stage} size={18} />
              </span>
              <strong>{node.definition.title}</strong>
              <span className="current-card-status">
                <Status size={13} aria-hidden="true" /> {statusText[node.status]}
                {progressText(node) && <small>{progressText(node)}</small>}
              </span>
            </a>
          )
        })}
      </div>
    </section>
  )
}
