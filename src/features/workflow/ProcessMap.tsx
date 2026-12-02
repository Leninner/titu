import { useEffect, useState, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowRight,
  CalendarClock,
  Eye,
  EyeOff,
  CircleCheck,
  FileText,
  ListChecks,
  Lock,
} from 'lucide-react'
import { useWorkspace } from '../../app/WorkspaceContext'
import { statusIcons, statusText } from './workflow-icons'
import { catalog } from '../../catalog'
import { processMap, type ProcessNode } from '../../domain/process-map'
import { ReportGuideLinks } from './ReportGuide'
import { processPhases, type PhaseStep, type ProcessPhase } from '../../domain/process-phases'
import { countdown, dateLabel, statusName, urgency } from './process-node-labels'


function useCompact(query = '(max-width: 760px)') {
  const [compact, setCompact] = useState(() => typeof window.matchMedia === 'function' && window.matchMedia(query).matches)
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const media = window.matchMedia(query)
    const change = () => setCompact(media.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [query])
  return compact
}


function nodeLabel(node: ProcessNode) {
  const parts = [node.definition.title, statusName(node).toLowerCase()]
  if (node.event) parts.push(`fecha clave ${dateLabel(node)}${countdown(node) ? `, ${countdown(node).toLowerCase()}` : ''}`)
  if (node.documents.total) parts.push(`${node.documents.done} de ${node.documents.total} documentos`)
  return parts.join(' · ')
}

function NodeContent({ node, needs = [] }: { node: ProcessNode; needs?: ProcessNode[] }) {
  const Icon = statusIcons[node.status]
  const total = node.documents.total + node.checks.total
  const done = node.documents.done + node.checks.done
  return (
    <>
      <span className="process-node-top">
        {node.definition.optional && <span className="process-node-folder is-otros">Opcional</span>}
        <span className="process-node-status">
          <Icon size={14} aria-hidden="true" />
          {statusName(node)}
        </span>
      </span>
      <strong className="process-node-title">{node.definition.title}</strong>
      <span className="process-node-meta">
        {node.event && (
          <span className={`process-node-date ${urgency(node)}`}>
            <CalendarClock size={13} aria-hidden="true" />
            {dateLabel(node)}
            {countdown(node) && <em>{countdown(node)}</em>}
          </span>
        )}
        {total > 0 && (
          <span className="process-node-progress">
            {node.documents.total > 0 ? <FileText size={13} aria-hidden="true" /> : <ListChecks size={13} aria-hidden="true" />}
            {node.documents.total > 0
              ? `${node.documents.done}/${node.documents.total} documentos`
              : `${done}/${total} requisitos`}
            <span className="process-node-bar" aria-hidden="true">
              <span style={{ width: `${Math.round((done / total) * 100)}%` }} />
            </span>
          </span>
        )}
        {needs.length > 0 && (
          <span className="process-node-needs">
            <Lock size={12} aria-hidden="true" />
            Necesita: {needs.map((item) => item.definition.title).join(' · ')}
          </span>
        )}
      </span>
    </>
  )
}

const completedKey = 'process-show-completed'

function savedShowCompleted() {
  try {
    return window.localStorage.getItem(completedKey) !== 'false'
  } catch {
    return true
  }
}

const phaseDone = (phase: ProcessPhase) => phase.total > 0 && phase.completed === phase.total

function StepCard({
  step,
  selectedId,
  onOpen,
}: {
  step: PhaseStep
  selectedId?: string
  onOpen: (id: string) => void
}) {
  const { node, needs } = step
  const className = `process-node is-${node.status} ${node.next ? 'is-next' : ''} ${node.definition.id === selectedId ? 'is-selected' : ''}`
  return (
    <button
      type="button"
      className={className}
      aria-label={nodeLabel(node)}
      aria-haspopup="dialog"
      onClick={() => onOpen(node.definition.id)}
    >
      <NodeContent node={node} needs={needs} />
    </button>
  )
}

function PhaseRow({
  phase,
  compact,
  selectedId,
  onOpen,
}: {
  phase: ProcessPhase
  compact: boolean
  selectedId?: string
  onOpen: (id: string) => void
}) {
  const done = phaseDone(phase)
  return (
    <section className={`process-phase ${done ? 'is-done' : ''}`} aria-labelledby={`phase-${phase.id}`}>
      <header className="process-phase-head">
        <span className="process-phase-number" aria-hidden="true">
          {done ? <CircleCheck size={16} /> : phase.number}
        </span>
        <h2 id={`phase-${phase.id}`}>{phase.title}</h2>
        <span className="process-phase-count">
          {phase.completed} de {phase.total}
        </span>
      </header>
      <ol className="process-phase-steps">
        {phase.steps.map((step, index) => (
          <li key={step.node.definition.id} className={index > 0 && !step.followsPrevious ? 'is-parallel' : undefined}>
            {index > 0 && step.followsPrevious && (
              <span className="process-phase-arrow" aria-hidden="true">
                {compact ? <ArrowDown size={16} /> : <ArrowRight size={16} />}
              </span>
            )}
            <StepCard step={step} selectedId={selectedId} onOpen={onOpen} />
          </li>
        ))}
      </ol>
    </section>
  )
}

export function ProcessMap({ now, viewToggle, selectedId }: { now: Date; viewToggle: ReactNode; selectedId?: string }) {
  const { workspace } = useWorkspace()
  const map = processMap(workspace, catalog, now)
  const compact = useCompact()
  const [showCompleted, setShowCompleted] = useState(savedShowCompleted)
  const nextNode = map.nodes.find((node) => node.next)
  const upcoming = map.nodes
    .filter((node) => node.event && node.status !== 'done' && !node.reminder?.expired)
    .sort((a, b) => a.event!.startDate.localeCompare(b.event!.startDate))[0]
  const phases = processPhases(map.nodes)
  const hidden = showCompleted ? [] : phases.filter(phaseDone)
  const visible = phases.filter((phase) => !hidden.includes(phase))

  function toggleCompleted() {
    const next = !showCompleted
    setShowCompleted(next)
    try {
      window.localStorage.setItem(completedKey, String(next))
    } catch {
      // The preference is a convenience; the map works without storage.
    }
  }

  function open(id: string) {
    window.location.assign(`#/proceso/${id}`)
  }

  return (
    <div className="process-map">
      <div className="process-toolbar">
        <div className="process-toolbar-actions">
          {viewToggle}
          <button type="button" className="process-completed-toggle" aria-pressed={!showCompleted} onClick={toggleCompleted}>
            {showCompleted ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
            {showCompleted ? 'Ocultar completadas' : 'Ver completadas'}
          </button>
        </div>
        <ul className="process-legend" aria-label="Estados">
          {(['done', 'active', 'waiting', 'blocked'] as const).map((status) => {
            const Icon = statusIcons[status]
            return (
              <li key={status} className={`is-${status}`}>
                <Icon size={14} aria-hidden="true" /> {statusText[status]}
              </li>
            )
          })}
        </ul>
      </div>
      <div className="process-summary">
        <div className="process-summary-progress">
          <span>
            <strong>{map.completed}</strong> de {map.total} trámites completados
          </span>
          <span className="process-summary-bar" aria-hidden="true">
            <span style={{ width: `${map.total ? (map.completed / map.total) * 100 : 0}%` }} />
          </span>
        </div>
        {nextNode && (
          <button type="button" className="process-summary-next" onClick={() => open(nextNode.definition.id)}>
            <span>Siguiente paso</span>
            <strong>{nextNode.definition.title}</strong>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
        {upcoming && (
          <button type="button" className={`process-summary-date ${urgency(upcoming)}`} onClick={() => open(upcoming.definition.id)}>
            <CalendarClock size={16} aria-hidden="true" />
            <span>Próxima fecha</span>
            <strong>{dateLabel(upcoming)} · {upcoming.event!.title}</strong>
          </button>
        )}
      </div>
      {hidden.length > 0 && (
        <p className="process-hidden-note">
          <CircleCheck size={15} aria-hidden="true" />
          {hidden.length === 1 ? 'Etapa completada oculta' : `${hidden.length} etapas completadas ocultas`}:{' '}
          {hidden.map((phase) => phase.title).join(' · ')}
        </p>
      )}
      <div className="process-phases" aria-label="Mapa del proceso">
        {visible.map((phase) => (
          <PhaseRow key={phase.id} phase={phase} compact={compact} selectedId={selectedId} onOpen={open} />
        ))}
      </div>
      <section className="process-extras" aria-labelledby="process-optional-title">
        <h2 id="process-optional-title">Fuera del recorrido principal</h2>
        <div className="process-extras-grid">
          <section className="process-guide-note" aria-labelledby="process-guide-title">
            <span className="process-node-folder is-guia">Consulta</span>
            <h2 id="process-guide-title">Guía del informe final</h2>
            <div className="process-guide-links">
              <ReportGuideLinks />
            </div>
          </section>
          {map.optional.map((node) => (
            <StepCard
              key={node.definition.id}
              step={{ node, followsPrevious: false, needs: [] }}
              selectedId={selectedId}
              onOpen={open}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
