import { type ReactNode } from 'react'
import { Route as GeneralRoute } from '@/routes/settings/index'
import { Route as AppearanceRoute } from '@/routes/settings/appearance'
import { Route as AccountRoute } from '@/routes/settings/account'

interface SettingsLayoutPageProps {
  children: ReactNode
}

export function SettingsLayoutPage({ children }: SettingsLayoutPageProps) {
  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      <div role="tablist" className="tabs tabs-border mb-6">
        <GeneralRoute.Link
          role="tab"
          className="tab"
          activeProps={{ className: 'tab tab-active' }}
          activeOptions={{ exact: true }} // prevents accidentally matching the child routes
        >
          General
        </GeneralRoute.Link>
        <AppearanceRoute.Link
          role="tab"
          className="tab"
          activeProps={{ className: 'tab tab-active' }}
        >
          Appearance
        </AppearanceRoute.Link>
        <AccountRoute.Link
          role="tab"
          className="tab"
          activeProps={{ className: 'tab tab-active' }}
        >
          Account
        </AccountRoute.Link>
      </div>

      {children}
    </div>
  )
}
