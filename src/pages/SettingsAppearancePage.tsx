import { useTheme, type Theme } from '@/settings'
import { SunIcon, MoonIcon } from 'lucide-react'

const options: { value: Theme; label: string; icon: typeof SunIcon }[] = [
  { value: 'light', label: 'Light', icon: SunIcon },
  { value: 'dark', label: 'Dark', icon: MoonIcon },
]

export function SettingsAppearancePage() {
  const [theme, setTheme] = useTheme()

  return (
    <div className="card bg-base-300 shadow-sm">
      <div className="card-body gap-4">
        <h2 className="font-semibold">Theme</h2>
        <div className="flex gap-3">
          {options.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setTheme(value)}
              className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                theme === value
                  ? 'border-primary text-primary'
                  : 'border-base-content/20 text-base-content/60'
              }`}
            >
              <Icon className="size-6" />
              <span className="text-sm font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
