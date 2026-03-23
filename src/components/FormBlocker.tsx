import { useBlocker } from '@tanstack/react-router'
import { UnsavedChangesDialog } from './UnsavedChangesDialog'

interface FormBlockerProps {
  isDirty: boolean
  isSubmitting?: boolean
  dialogTitle?: string
  dialogMessage?: string
}

export function FormBlocker({
  isDirty,
  isSubmitting = false,
  dialogTitle,
  dialogMessage,
}: FormBlockerProps) {
  const { proceed, reset, status } = useBlocker({
    shouldBlockFn: () => isDirty && !isSubmitting,
    withResolver: true,
  })

  return (
    <UnsavedChangesDialog
      isOpen={status === 'blocked'}
      onConfirm={() => proceed?.()}
      onCancel={() => reset?.()}
      title={dialogTitle}
      message={dialogMessage}
    />
  )
}
