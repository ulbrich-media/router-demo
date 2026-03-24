import { createFileRoute } from '@tanstack/react-router'
import { SettingsAccountPage } from '@/pages/SettingsAccountPage'

export const Route = createFileRoute('/settings/account')({
  component: SettingsAccountPage,
})
