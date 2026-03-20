import { Modal } from './Modal'

interface UnsavedChangesDialogProps {
  isOpen: boolean
  onConfirm: () => void
  onCancel: () => void
  title?: string
  message?: string
}

export function UnsavedChangesDialog({
  isOpen,
  onConfirm,
  onCancel,
  title = 'Unsaved Changes',
  message = 'You have unsaved changes that will be lost if you continue. Are you sure you want to leave this page?'
}: UnsavedChangesDialogProps) {
  return (
    <Modal isOpen={isOpen} onClose={onCancel}>
      <div className="text-center">
        <div className="text-6xl mb-4">⚠️</div>
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        <p className="text-base-content/80 mb-6 leading-relaxed">
          {message}
        </p>

        <div className="flex gap-3 justify-center">
          <button
            onClick={onCancel}
            className="btn btn-ghost"
          >
            Stay on Page
          </button>
          <button
            onClick={onConfirm}
            className="btn btn-error"
          >
            Leave Without Saving
          </button>
        </div>
      </div>
    </Modal>
  )
}