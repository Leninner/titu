import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { Dialog as Root, DialogClose, DialogContent, DialogTitle } from './ui/dialog'

export function Dialog({
  title,
  onClose,
  children,
  wide = false,
}: {
  title: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}) {
  return (
    <Root open onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent className={`app-dialog${wide ? ' is-wide' : ''}`} aria-describedby={undefined}>
        <div className="app-dialog-head">
          <DialogTitle>{title}</DialogTitle>
          <DialogClose asChild>
            <button type="button" className="icon-button" aria-label="Cerrar">
              <X size={18} aria-hidden="true" />
            </button>
          </DialogClose>
        </div>
        <div className="app-dialog-body">{children}</div>
      </DialogContent>
    </Root>
  )
}
