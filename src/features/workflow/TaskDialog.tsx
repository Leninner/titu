import { useState } from 'react'
import { CalendarClock, X } from 'lucide-react'
import type { ProcessNode } from '../../domain/process-map'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '../../components/ui/dialog'
import { Tooltip } from '../../components/ui/tooltip'
import { shortDate } from '../calendar/short-date'
import { InformationalDetail } from './InformationalDetail'
import { TaskDetail } from './TaskDetail'
import { countdown, dateLabel, urgency } from './process-node-labels'
import '../../styles/task-dialog.css'

function KeyDate({ node }: { node: ProcessNode }) {
  const event = node.event
  if (!event) return null
  const [day, month] = shortDate(event.startDate).split(' ')
  const soon = countdown(node)
  return (
    <div className={`task-date ${urgency(node)}`}>
      <span className="task-date-day" aria-hidden="true">
        <strong>{day}</strong>
        <span>{month}</span>
      </span>
      <span className="task-date-copy">
        <span className="visually-hidden">Fecha clave {dateLabel(node)}: </span>
        <strong>{soon || event.title}</strong>
        <span>{soon ? event.title : dateLabel(node)}</span>
      </span>
      <CalendarClock size={15} aria-hidden="true" className="task-date-icon" />
    </div>
  )
}

export function TaskDialog({ node, onClose }: { node: ProcessNode; onClose: () => void }) {
  const [actions, setActions] = useState<HTMLDivElement | null>(null)
  const definition = node.definition
  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent
        className="task-dialog"
        // Focus the dialog itself so the header icons do not open their tooltip on arrival.
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          ;(event.currentTarget as HTMLElement).focus()
        }}
      >
        <header className="task-dialog-head">
          <div className="task-dialog-heading">
            <DialogTitle>{definition.title}</DialogTitle>
            <DialogDescription className="visually-hidden">{definition.summary}</DialogDescription>
          </div>
          <div className="task-dialog-actions" ref={setActions} />
          <Tooltip label="Cerrar">
            <DialogClose asChild>
              <button type="button" className="task-dialog-icon" aria-label="Cerrar detalle">
                <X size={18} aria-hidden="true" />
              </button>
            </DialogClose>
          </Tooltip>
        </header>
        {definition.informational ? (
          <div className="task-layout">
            <aside className="task-rail"><KeyDate node={node} /></aside>
            <div className="task-step-panel">
              <InformationalDetail definition={definition} embedded />
            </div>
          </div>
        ) : (
          <TaskDetail key={definition.id} definition={definition} headerTarget={actions} aside={<KeyDate node={node} />} />
        )}
      </DialogContent>
    </Dialog>
  )
}
