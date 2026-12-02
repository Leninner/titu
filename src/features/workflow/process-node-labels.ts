import type { ProcessNode } from '../../domain/process-map'
import { shortDate } from '../calendar/short-date'
import { statusText } from './workflow-icons'

export function dateLabel(node: ProcessNode) {
  const event = node.event
  if (!event) return ''
  const range = event.endDate ? `${shortDate(event.startDate)} – ${shortDate(event.endDate)}` : shortDate(event.startDate)
  return event.localTime ? `${range} · ${event.localTime}` : range
}

export function countdown(node: ProcessNode) {
  const reminder = node.reminder
  if (!reminder || node.status === 'done') return ''
  if (reminder.expired) return 'Venció'
  if (reminder.daysRemaining === 0) return 'Hoy'
  if (reminder.daysRemaining === 1) return 'Mañana'
  return reminder.daysRemaining <= 21 ? `Faltan ${reminder.daysRemaining} días` : ''
}

export function urgency(node: ProcessNode) {
  const reminder = node.reminder
  if (!reminder || node.status === 'done') return ''
  if (reminder.expired) return 'is-late'
  return reminder.daysRemaining <= 7 ? 'is-soon' : ''
}

export function statusName(node: ProcessNode) {
  if (node.next) return 'Siguiente paso'
  if (node.stageLabel) return node.stageLabel
  if (node.definition.optional && node.status === 'active') return 'Si lo necesitas'
  return statusText[node.status]
}
