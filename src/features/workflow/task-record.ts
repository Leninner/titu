import type { TaskRecord, TaskStatus } from '../../domain/types'

export { taskFor } from '../../domain/task-record'

export const withStatus = (task: TaskRecord, status: TaskStatus, note: string): TaskRecord => ({
  ...task,
  status,
  note,
  history: [...task.history, { at: new Date().toISOString(), status, note }],
})

export const withChecks = (task: TaskRecord, checks: Record<string, boolean>): TaskRecord => ({
  ...task,
  requirementChecks: { ...task.requirementChecks, ...checks },
})

export const statusLabels = {
  pending: 'Pendiente',
  preparing: 'En preparación',
  waiting: 'Esperando respuesta',
  submitted: 'Enviado',
  observed: 'Con observaciones',
  completed: 'Completado',
}
