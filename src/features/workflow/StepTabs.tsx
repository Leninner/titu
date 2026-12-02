import { useRef, type KeyboardEvent } from 'react'
import { Check, type LucideIcon } from 'lucide-react'

export interface StepTabItem {
  id: string
  label: string
  done: boolean
  detail: string
  icon?: LucideIcon
  warning?: boolean
}

export const stepTabId = (step: string) => `task-step-tab-${step}`
export const stepPanelId = (step: string) => `task-step-panel-${step}`

const keyOffsets: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }

export function StepTabs({
  steps,
  active,
  onSelect,
}: {
  steps: StepTabItem[]
  active: string
  onSelect: (step: string) => void
}) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  function move(event: KeyboardEvent<HTMLButtonElement>) {
    const current = steps.findIndex((step) => step.id === active)
    const target =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? steps.length - 1
          : keyOffsets[event.key] !== undefined
            ? (current + keyOffsets[event.key] + steps.length) % steps.length
            : undefined
    if (target === undefined) return
    event.preventDefault()
    onSelect(steps[target].id)
    tabs.current[target]?.focus()
  }

  const numbers = steps.reduce<number[]>(
    (list, step) => [...list, (list.at(-1) ?? 0) + (step.icon ? 0 : 1)],
    [],
  )
  return (
    <div className="task-steps" role="tablist" aria-label="Pasos del trámite" aria-orientation="vertical">
      {steps.map((step, index) => {
        const selected = step.id === active
        const Icon = step.icon
        return (
          <button
            key={step.id}
            ref={(element) => {
              tabs.current[index] = element
            }}
            type="button"
            role="tab"
            id={stepTabId(step.id)}
            aria-selected={selected}
            aria-controls={stepPanelId(step.id)}
            tabIndex={selected ? 0 : -1}
            className={`task-step ${Icon ? 'is-overview' : ''} ${step.warning ? 'is-warning' : ''} ${step.done ? 'is-done' : ''} ${selected ? 'is-active' : ''}`}
            onClick={() => onSelect(step.id)}
            onKeyDown={move}
          >
            <span className="task-step-marker" aria-hidden="true">
              {Icon ? <Icon size={15} /> : step.done ? <Check size={14} strokeWidth={3} /> : numbers[index]}
            </span>
            <span className="task-step-copy">
              <strong>{step.label}</strong>
              <span>{step.detail}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
