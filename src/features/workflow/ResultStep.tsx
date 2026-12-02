import type { ReactNode } from 'react'
import { useWorkspace } from '../../app/WorkspaceContext'
import { catalog } from '../../catalog'
import { outputUsage, unavailableAsOutput } from '../../domain/output-chain'
import type { Requirement, TaskRecord, WorkflowDefinition, Workspace } from '../../domain/types'
import { fileRequirements, type FileHandlers } from './PrepareStep'
import { RequirementFields } from './RequirementFields'
import { RequirementsPanel } from './RequirementsPanel'

function MissingList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="task-result-missing" role="note">
      <strong>{title}</strong>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  )
}

function usageTitles(outputs: Requirement[], definition: WorkflowDefinition, workspace: Workspace) {
  return Object.fromEntries(
    fileRequirements(outputs).flatMap((requirement) => {
      const titles = outputUsage(requirement.category, definition.id, workspace, catalog)
      return titles.length ? [[requirement.id, titles]] : []
    }),
  )
}

export function ResultStep({
  definition,
  task,
  outputs,
  missingInputs,
  missingOutputs,
  lead,
  files,
  observation,
  onObservationChange,
  onTaskChange,
}: {
  definition: WorkflowDefinition
  task: TaskRecord
  outputs: Requirement[]
  missingInputs: string[]
  missingOutputs: string[]
  lead?: ReactNode
  files: FileHandlers
  observation?: string
  onObservationChange: (note: string) => void
  onTaskChange: (task: TaskRecord) => void
}) {
  const { workspace } = useWorkspace()
  const documents = fileRequirements(outputs)
  const unavailableIds = unavailableAsOutput(task.id, workspace)
  const panel = (
    <RequirementsPanel
      requirements={documents}
      selectedIds={task.outputVersionIds}
      anchorPrefix="task-output"
      layout="cards"
      purpose="result"
      usage={usageTitles(outputs, definition, workspace)}
      excludedIds={unavailableIds}
      {...files}
    />
  )
  const missing = lead ? [...missingInputs, ...missingOutputs] : missingInputs
  return (
    <>
      {lead ? <div className="signature-step">{lead}{panel}</div> : panel}
      <RequirementFields
        requirements={outputs}
        task={task}
        anchorPrefix="task-output"
        onChange={(id, value) =>
          onTaskChange({ ...task, requirementChecks: { ...task.requirementChecks, [id]: value } })}
      />
      {task.status !== 'completed' && (missing.length > 0
        ? <MissingList title={lead ? 'Falta para completar' : 'Falta en la entrega'} items={missing} />
        : missingOutputs.length > 0 && <MissingList title="Falta para completar" items={missingOutputs} />)}
      {observation !== undefined && (
        <label className="field task-observation">
          <span>Observación recibida</span>
          <textarea value={observation} onChange={(event) => onObservationChange(event.target.value)} />
        </label>
      )}
    </>
  )
}
