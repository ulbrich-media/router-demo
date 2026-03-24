import { createFileRoute } from '@tanstack/react-router'
import { SettingsAppearancePage } from '@/pages/SettingsAppearancePage'

export const Route = createFileRoute('/settings/appearance')({
  component: SettingsAppearancePage,
})
