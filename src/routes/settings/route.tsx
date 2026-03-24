import { createFileRoute, Outlet } from '@tanstack/react-router'
import { SettingsLayoutPage } from '@/pages/SettingsLayoutPage'

export const Route = createFileRoute('/settings')({
  component: SettingsLayoutRouteComponent,
})

function SettingsLayoutRouteComponent() {
  return (
    <SettingsLayoutPage>
      <Outlet />
    </SettingsLayoutPage>
  )
}
