import { ArrowRight, CalendarDays, CircleCheckBig, FileText, Flag, FileUp, Hourglass, ListChecks, TriangleAlert, type LucideIcon } from 'lucide-react'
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
  const { event, reminder } = node
  if (!event || !reminder) return null
  const date = shortDate(event.endDate ?? event.startDate)
  const days = reminder.daysRemaining
  return (
    <div className="focus-countdown" title={event.title}>
      {reminder.expired ? (
        <>
          <TriangleAlert size={30} aria-hidden="true" />
          <strong className="focus-countdown-value is-word">Vencida</strong>
        </>
      ) : (
        <strong className="focus-countdown-value">
          {days === 0 ? 'Hoy' : days}
          {days > 0 && <small>{days === 1 ? 'día' : 'días'}</small>}
        </strong>
      )}
      <span className="focus-countdown-date"><CalendarDays size={14} aria-hidden="true" /> {date}</span>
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
    <ul className="focus-missing" aria-label={pendingLabel(node.missing.length)}>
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
      {hidden > 0 && <li className="focus-missing-more" title={node.missing.slice(visibleMissing).join('\n')}>+{hidden}</li>}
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
  return (
    <section className={`focus-hero ${urgencyOf(node)}`} aria-label="Tu próximo trámite">
      <div className="focus-main">
        <span className="focus-icon" aria-hidden="true">
          {node ? <StageIcon stage={node.definition.stage} size={26} /> : <CircleCheckBig size={26} />}
        </span>
        <h2>{node?.definition.title ?? 'Todo al día'}</h2>
        {waiting && <span className="focus-waiting"><Hourglass size={14} aria-hidden="true" /> En espera</span>}
      </div>
      {node && <Countdown node={node} />}
      {node && !waiting && (node.missing.length
        ? <Missing node={node} />
        : <p className="focus-ready"><CircleCheckBig size={16} aria-hidden="true" /> Requisitos listos</p>)}
      <a className="focus-cta" href={node ? taskHref(node) : '#/documentos'}>
        {node ? (waiting ? 'Ver seguimiento' : 'Continuar') : 'Ver documentos'}
        <ArrowRight size={18} aria-hidden="true" />
      </a>
      <div className="focus-progress" title={`${completed} de ${total} etapas`}>
        <Flag size={15} aria-hidden="true" />
        <span className="focus-progress-text"><strong>{completed}</strong>/{total}</span>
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
  return `${node.documents.done}/${node.documents.total}`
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
                <span className="current-card-state" title={statusText[node.status]}>
                  <Status size={15} aria-hidden="true" />
                  <span className="visually-hidden">{statusText[node.status]}</span>
                </span>
                {progressText(node) && <small><FileText size={13} aria-hidden="true" /> {progressText(node)}</small>}
              </span>
            </a>
          )
        })}
      </div>
    </section>
  )
}
