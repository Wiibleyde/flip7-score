import { useEffect, useId, useRef, type ReactNode } from 'react'

type Props = { open: boolean; title: string; onClose: () => void; children: ReactNode }

export function Modal({ open, title, onClose, children }: Props) {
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
      className="panel m-auto max-h-[85dvh] w-[min(24rem,calc(100vw-2rem))] overflow-y-auto p-5 text-ink"
    >
      <h2 id={titleId} className="title wrap-anywhere">{title}</h2>
      {children}
    </dialog>
  )
}
