import { Modal } from './Modal'

type Props = {
  open: boolean
  title: string
  text: string
  confirmLabel: string
  onConfirm: () => void
  onClose: () => void
}

export function ConfirmDialog({ open, title, text, confirmLabel, onConfirm, onClose }: Props) {
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <p className="mt-2 text-lg">{text}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" className="btn grow" onClick={onClose}>Annuler</button>
        <button type="button" className="btn btn-danger grow" onClick={onConfirm}>
          {confirmLabel}
        </button>
      </div>
    </Modal>
  )
}
