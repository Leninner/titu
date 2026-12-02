import {
  Award,
  CalendarClock,
  Download,
  FilePen,
  GraduationCap,
  History,
  Landmark,
  Library,
  PenLine,
  ScrollText,
  SearchCheck,
  Send,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react'
import type { GuideIcon, RubricCriterion, TaskRecord, WorkflowDefinition } from '../../domain/types'
import { Dialog } from '../../components/Dialog'
import { Tooltip } from '../../components/ui/tooltip'
import { SourceCriteria } from './SourceCriteria'
import { statusLabels } from './task-record'

export type TaskSection = 'history' | 'sources'

const sectionTitles: Record<TaskSection, string> = {
  history: 'Historial de estados',
  sources: 'Fuentes y criterios',
}
const sectionIcons = { history: History, sources: ScrollText }

const historyDate = (timestamp: string) =>
  new Intl.DateTimeFormat('es-EC', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'America/Guayaquil',
  }).format(new Date(timestamp))

export const guideIcons: Record<GuideIcon, LucideIcon> = {
  prepare: FilePen,
  send: Send,
  sign: PenLine,
  review: SearchCheck,
  council: Landmark,
  grade: GraduationCap,
  library: Library,
  calendar: CalendarClock,
  download: Download,
  deliver: Award,
}

const points = (value: number) => new Intl.NumberFormat('es-EC').format(value)

export function Rubric({ title, criteria }: { title: string; criteria: RubricCriterion[] }) {
  const total = criteria.reduce((sum, criterion) => sum + criterion.points, 0)
  const highest = Math.max(...criteria.map((criterion) => criterion.points))
  return (
    <section className="guide-rubric" aria-label={title}>
      <h3>{title}</h3>
      <ul>
        {criteria.map((criterion) => (
          <li key={criterion.label}>
            <span>{criterion.label}</span>
            <span className="guide-rubric-track" aria-hidden="true">
              <span style={{ width: `${(criterion.points / highest) * 100}%` }} />
            </span>
            <strong>{points(criterion.points)}</strong>
          </li>
        ))}
      </ul>
      <p>
        Total <strong>{points(total)}</strong>
      </p>
    </section>
  )
}

export function GuideTimeline({ definition }: { definition: WorkflowDefinition }) {
  return (
    <>
      <ol className="guide-timeline">
        {definition.guide.steps.map((item, index) => {
          const Icon = guideIcons[item.icon]
          return (
            <li key={index}>
              <span className="guide-timeline-icon" aria-hidden="true">
                <Icon size={16} />
              </span>
              <div>
                <span className="guide-timeline-actor">{item.actor}</span>
                <p>{item.text}</p>
              </div>
            </li>
          )
        })}
      </ol>
      {definition.guide.rubric && <Rubric {...definition.guide.rubric} />}
      {definition.guide.notes.length > 0 && (
        <section className="guide-notes" aria-labelledby="guide-notes-title">
          <h3 id="guide-notes-title">
            <TriangleAlert size={15} aria-hidden="true" /> Ten en cuenta
          </h3>
          <ul>
            {definition.guide.notes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        </section>
      )}
    </>
  )
}

function HistoryList({ task }: { task: TaskRecord }) {
  if (!task.history.length) return <p className="hint">Este trámite aún no cambia de estado.</p>
  return (
    <ol className="task-history">
      {[...task.history].reverse().map((entry, index) => (
        <li key={index}>
          <strong>{statusLabels[entry.status]}</strong>
          <span>{historyDate(entry.at)}</span>
          {entry.note && <p>{entry.note}</p>}
        </li>
      ))}
    </ol>
  )
}

export function TaskSectionDialog({
  section,
  task,
  definition,
  onClose,
}: {
  section: TaskSection
  task: TaskRecord
  definition: WorkflowDefinition
  onClose: () => void
}) {
  const content = {
    history: () => <HistoryList task={task} />,
    sources: () => <SourceCriteria sourceIds={definition.sourceIds} />,
  }
  return (
    <Dialog title={sectionTitles[section]} onClose={onClose}>
      {content[section]()}
    </Dialog>
  )
}

export function TaskSectionButtons({ onSelect }: { onSelect: (section: TaskSection) => void }) {
  return (
    <div className="task-section-buttons">
      {(Object.keys(sectionTitles) as TaskSection[]).map((section) => {
        const Icon = sectionIcons[section]
        return (
          <Tooltip key={section} label={sectionTitles[section]}>
            <button
              type="button"
              className="task-dialog-icon"
              aria-label={sectionTitles[section]}
              aria-haspopup="dialog"
              onClick={() => onSelect(section)}
            >
              <Icon size={18} aria-hidden="true" />
            </button>
          </Tooltip>
        )
      })}
    </div>
  )
}
