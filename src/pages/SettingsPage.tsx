import { useSlowMode } from '@/settings'
import { TurtleIcon } from 'lucide-react'

export function SettingsPage() {
  const [slowMode, setSlowMode] = useSlowMode()

  return (
    <div className="max-w-lg">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      <div className="card bg-base-300 shadow-sm">
        <div className="card-body gap-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <TurtleIcon className="size-5 text-base-content/60 shrink-0" />
              <div>
                <div className="font-medium">Slow Mode</div>
                <div className="text-sm text-base-content/60">
                  Increases request delay to show loading indicators
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              className="toggle toggle-warning"
              checked={slowMode}
              onChange={(e) => setSlowMode(e.target.checked)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
