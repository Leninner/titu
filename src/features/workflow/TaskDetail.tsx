import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useWorkspace } from '../../app/WorkspaceContext'
import { catalog } from '../../catalog'
import { withAutomaticCompletion } from '../../domain/auto-completion'
import { evidenceIdsForTask } from '../../domain/task-evidence'
import { taskSteps, type StepId } from '../../domain/task-steps'
import type { TaskRecord, TaskStatus, WorkflowDefinition } from '../../domain/types'
import { evaluateTask, sendsZip, signatureRequirements, taskInputs, taskOutputs } from '../../domain/workflow'
import { SubmissionZipButton } from './SubmissionZipButton'
import { repository } from '../../storage/repository'
import { addEvidence, reviseEvidence, withEvidence, type EvidenceField } from './evidence-actions'
import { PrepareStep, type FileHandlers } from './PrepareStep'
import { ResultStep } from './ResultStep'
import { SendStep } from './SendStep'
import { StepTabs, stepPanelId, stepTabId, type StepTabItem } from './StepTabs'
import { currentGuideStep, pendingDependencies, TaskSummary } from './TaskSummary'
import { ArrowRight, Lock, Route } from 'lucide-react'
import { persistTask } from './task-persistence'
import { TaskSectionButtons, TaskSectionDialog, type TaskSection } from './TaskMoreMenu'
import { SignatureChecklist } from './SignatureChecklist'
import { taskFor, withChecks, withStatus } from './task-record'
import { useCurrentTime } from './use-current-time'

export function TaskDetail({
  definition,
  headerTarget,
  aside,
}: {
  definition: WorkflowDefinition
  headerTarget?: HTMLElement | null
  aside?: ReactNode
}) {
  const { workspace, refresh, run, busy } = useWorkspace()
  const now = useCurrentTime()
  const [task, setTask] = useState<TaskRecord>(() => taskFor(definition.id, workspace))
  const [savedTask, setSavedTask] = useState(task)
  const latest = useRef({ task, saved: task })
  const [section, setSection] = useState<TaskSection>()
  const [observation, setObservation] = useState<string>()
  const { steps, initial } = taskSteps(task, definition, workspace, catalog, now)
  const blocked = pendingDependencies(definition, workspace).length > 0
  const [activeStep, setActiveStep] = useState<StepId | 'summary'>(initial)
  const evaluation = evaluateTask(task, workspace, catalog, now)
  const inputs = taskInputs(definition, workspace)
  const outputs = taskOutputs(definition, workspace)
  const signatures = signatureRequirements(definition, workspace)
  const selectedEvidenceIds = evidenceIdsForTask(task, definition, workspace)
  const step = activeStep === 'summary' || steps.some((item) => item.id === activeStep) ? activeStep : initial
  const guideStep = definition.guide.steps[currentGuideStep(task, definition, workspace)]
  const overview: StepTabItem = {
    id: 'summary',
    label: 'Resumen',
    done: false,
    icon: blocked ? Lock : Route,
    warning: blocked,
    detail: blocked
      ? 'Falta un trámite previo'
      : !guideStep
        ? 'Completado'
        : /^estudiante/i.test(guideStep.actor)
          ? 'Te toca'
          : `En espera · ${guideStep.actor.replace(/\s*\(.*\)$/, '')}`,
  }

  function change(next: TaskRecord) {
    latest.current.task = next
    setTask(next)
  }

  function remember(next: TaskRecord) {
    latest.current = { task: next, saved: next }
    setTask(next)
    setSavedTask(next)
  }

  async function persistFiles(next: TaskRecord) {
    remember(await persistTask(next, latest.current.saved))
    await refresh()
  }

  const automaticStatus = withAutomaticCompletion(savedTask, workspace, catalog).status
  useEffect(() => {
    if (automaticStatus !== latest.current.saved.status) void persistFiles(latest.current.saved)
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [automaticStatus])

  const fileHandlers = (field: EvidenceField): FileHandlers => ({
    onToggle: (versionId, checked) => {
      const next = withEvidence(latest.current.task, workspace, versionId, checked, field)
      change(next)
      if (definition.autoComplete) void run(() => persistFiles(next))
    },
    onUpload: async (file, category, documentId) => {
      const added = await addEvidence(
        latest.current.task,
        await repository.loadWorkspace(),
        file,
        category,
        documentId,
        field,
      )
      await persistFiles(added.task)
      return added.version
    },
    onRevise: async (version, revision) =>
      persistFiles(await reviseEvidence(latest.current.task, workspace, version, revision, field)),
  })

  function markSignatures(checks: Record<string, boolean>) {
    const next = withChecks(latest.current.task, checks)
    change(next)
    void run(() => persistFiles(next))
  }

  async function save(status: TaskStatus = task.status, note = task.note) {
    await run(async () => remember(await persistTask(withStatus(task, status, note), savedTask)))
  }

  function submit() {
    void run(async () => {
      await persistTask(task, savedTask)
      await repository.recordSubmission({
        taskId: task.id,
        exactVersionIds: [...selectedEvidenceIds],
        recipient: '',
        sentAt: new Date().toISOString(),
        note: task.note,
      })
      remember(taskFor(definition.id, await repository.loadWorkspace()))
      setActiveStep('result')
    })
  }

  const sectionButtons = <TaskSectionButtons onSelect={setSection} />
  const dirty = JSON.stringify(task) !== JSON.stringify(savedTask)
  const zip = sendsZip(definition) && (
    <SubmissionZipButton definition={definition} selectedIds={selectedEvidenceIds} ready={evaluation.ready} label="Descargar ZIP" />
  )
  const nextStep = steps.find((item) => item.id === initial)!
  const footer =
    step === 'summary' ? {
      actions: (
        <button type="button" className="primary" onClick={() => setActiveStep(initial)}>
          Ir a {nextStep.label} <ArrowRight size={16} aria-hidden="true" />
        </button>
      ),
    } : step === 'prepare' ? definition.autoComplete ? undefined : {
      status: busy ? 'Guardando…' : dirty ? 'Cambios sin guardar' : 'Guardado',
      actions: (
        <>
          {zip}
          <button
            type="button"
            className="primary"
            disabled={busy}
            onClick={() => void save(task.status === 'pending' ? 'preparing' : task.status)}
          >
            Guardar cambios
          </button>
        </>
      ),
    } : step === 'send' ? {
      status: evaluation.ready ? undefined : 'Preparar tiene requisitos pendientes',
      actions: (
        <>
          {zip}
          {!definition.directSend && (
            <button type="button" className="primary" disabled={busy || !evaluation.ready} onClick={submit}>
              Confirmar envío
            </button>
          )}
        </>
      ),
    } : {
      actions: observation !== undefined ? (
        <>
          <button type="button" disabled={busy} onClick={() => setObservation(undefined)}>Cancelar</button>
          <button
            type="button"
            className="primary"
            disabled={busy || !observation.trim()}
            onClick={() => {
              void save('observed', observation)
              setObservation(undefined)
            }}
          >
            Guardar observación
          </button>
        </>
      ) : task.status === 'completed' ? (
        <button type="button" disabled={busy} onClick={() => void save('preparing')}>Reabrir trámite</button>
      ) : (
        <>
          <button type="button" disabled={busy} onClick={() => setObservation(task.note)}>Hay una observación</button>
          <button type="button" className="primary" disabled={busy || !evaluation.canComplete} onClick={() => void save('completed')}>
            Completar trámite
          </button>
        </>
      ),
    }

  return (
    <section className="task-detail task-layout">
      {headerTarget ? createPortal(sectionButtons, headerTarget) : sectionButtons}
      <aside className="task-rail">
        <StepTabs steps={[overview, ...steps]} active={step} onSelect={(id) => setActiveStep(id as StepId | 'summary')} />
        {aside}
      </aside>
      <div className="task-main">
      <div
        className="task-step-panel"
        id={stepPanelId(step)}
        role="tabpanel"
        aria-labelledby={stepTabId(step)}
      >
        {step === 'summary' && <TaskSummary definition={definition} task={task} />}
        {step === 'prepare' && (
          <PrepareStep
            definition={definition}
            task={task}
            inputs={inputs}
            selectedIds={selectedEvidenceIds}
            files={fileHandlers('evidenceVersionIds')}
            onTaskChange={change}
          />
        )}
        {step === 'send' && (
          <SendStep definition={definition} task={task} />
        )}
        {step === 'result' && (
          <ResultStep
            definition={definition}
            task={task}
            outputs={outputs}
            missingInputs={evaluation.missingRequirements}
            missingOutputs={evaluation.missingOutputs}
            lead={signatures.length > 0 && (
              <SignatureChecklist signatures={signatures} task={task} anchorPrefix="task-requirement" onChange={markSignatures} />
            )}
            files={fileHandlers('outputVersionIds')}
            observation={observation}
            onObservationChange={setObservation}
            onTaskChange={change}
          />
        )}
      </div>
      {footer && (
        <footer className="task-footer">
          {footer.status ? <output className="task-footer-status">{footer.status}</output> : <span />}
          <div className="task-footer-actions">{footer.actions}</div>
        </footer>
      )}
      </div>
      {section && (
        <TaskSectionDialog
          section={section}
          task={task}
          definition={definition}
          onClose={() => setSection(undefined)}
        />
      )}
    </section>
  )
}
