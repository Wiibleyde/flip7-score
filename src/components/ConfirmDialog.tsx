import { useEffect, useId, useRef } from 'react'

type Props = {
  open: boolean
  title: string
  text: string
  confirmLabel: string
  onConfirm: () => void
  onClose: () => void
}

export function ConfirmDialog({ open, title, text, confirmLabel, onConfirm, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={onClose}
      onClose={onClose}
      className="ribbon m-auto w-[min(24rem,calc(100vw-2rem))] text-ink"
    >
      <div className="p-4">
        <h2 id={titleId} className="font-display text-3xl leading-none">{title}</h2>
        <p className="mt-2 text-lg">{text}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" className="btn grow" onClick={onClose}>Annuler</button>
          <button type="button" className="btn btn-danger grow" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}
