import { Check, Lock, TriangleAlert } from 'lucide-react'
import { useWorkspace } from '../../app/WorkspaceContext'
import { catalog } from '../../catalog'
import type { TaskRecord, WorkflowDefinition, Workspace } from '../../domain/types'
import { applicableDependencies, workflowCompleted } from '../../domain/workflow'
import { guideIcons, Rubric } from './TaskMoreMenu'

const isStudent = (actor: string) => /^estudiante/i.test(actor)

export function pendingDependencies(definition: WorkflowDefinition, workspace: Workspace) {
  return applicableDependencies(definition, workspace, catalog)
    .filter((id) => !workflowCompleted(id, workspace, catalog))
    .map((id) => catalog.workflowDefinitions.find((item) => item.id === id)!)
}

// Where the task stands in its guide: the student's part until it is sent, then the first
// institutional step; every step is done once the task is completed.
export function currentGuideStep(task: TaskRecord, definition: WorkflowDefinition, workspace: Workspace) {
  const steps = definition.guide.steps
  if (task.status === 'completed') return steps.length
  const sent = ['submitted', 'waiting', 'observed'].includes(task.status) ||
    workspace.submissions.some((submission) => submission.taskId === task.id)
  if (!sent) return 0
  const institutional = steps.findIndex((step) => !isStudent(step.actor))
  return institutional === -1 ? steps.length - 1 : institutional
}

export function TaskSummary({ definition, task }: { definition: WorkflowDefinition; task: TaskRecord }) {
  const { workspace } = useWorkspace()
  const blockers = pendingDependencies(definition, workspace)
  const current = blockers.length ? -1 : currentGuideStep(task, definition, workspace)
  const { steps, notes, rubric } = definition.guide
  return (
    <div className="task-summary-view">
      <ol className="tracker" aria-label="Seguimiento del trámite">
        {blockers.length > 0 && (
          <li className="tracker-step is-blocked is-current">
            <span className="tracker-marker" aria-hidden="true"><Lock size={16} /></span>
            <div className="tracker-body">
              <p className="tracker-actor">Antes de empezar <span className="tracker-flag">Falta</span></p>
              <p className="tracker-text">Completa primero:</p>
              <ul className="tracker-links">
                {blockers.map((item) => (
                  <li key={item.id}><a href={`#/proceso/${item.id}`}>{item.title}</a></li>
                ))}
              </ul>
            </div>
          </li>
        )}
        {steps.map((step, index) => {
          const Icon = guideIcons[step.icon]
          const state = index < current ? 'is-done' : index === current ? 'is-current' : 'is-next'
          return (
            <li key={index} className={`tracker-step ${state}`}>
              <span className="tracker-marker" aria-hidden="true">
                {state === 'is-done' ? <Check size={16} strokeWidth={2.5} /> : <Icon size={16} />}
              </span>
              <div className="tracker-body">
                <p className="tracker-actor">
                  {step.actor}
                  {state === 'is-current' && (
                    <span className="tracker-flag">{isStudent(step.actor) ? 'Te toca' : 'En espera'}</span>
                  )}
                  {state === 'is-done' && <span className="visually-hidden"> · hecho</span>}
                </p>
                <p className="tracker-text">{step.text}</p>
              </div>
            </li>
          )
        })}
      </ol>
      {rubric && <Rubric {...rubric} />}
      {notes.length > 0 && (
        <section className="tracker-notes" aria-label="Ten en cuenta">
          <TriangleAlert size={16} aria-hidden="true" />
          <ul>{notes.map((note) => <li key={note}>{note}</li>)}</ul>
        </section>
      )}
    </div>
  )
}
