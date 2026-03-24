import { Route as LoginRoute } from '@/routes/login'
import { useAuth } from '@/auth/AuthContext'
import { LogInIcon } from 'lucide-react'
import { UserAvatar } from '@/components/UserAvatar'

export function SettingsAccountPage() {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated || !user) {
    return (
      <div className="card bg-base-300 shadow-sm">
        <div className="card-body items-center text-center gap-4">
          <LogInIcon className="size-10 text-base-content/30" />
          <div>
            <p className="font-medium">Not logged in</p>
            <p className="text-sm text-base-content/60 mt-1">
              Log in to view your account details.
            </p>
          </div>
          <LoginRoute.Link className="btn btn-primary btn-sm">
            Go to Login
          </LoginRoute.Link>
        </div>
      </div>
    )
  }

  return (
    <div className="card bg-base-300 shadow-sm">
      <div className="card-body gap-4">
        <div className="flex items-center gap-4">
          <UserAvatar name={user.name} size="lg" />
          <div>
            <p className="font-semibold text-lg">{user.name}</p>
            <p className="text-sm text-base-content/60">ID: {user.id}</p>
          </div>
        </div>

        <div className="divider my-0" />

        <div className="flex justify-between items-center text-sm">
          <span className="text-base-content/60">Status</span>
          <span className="badge badge-success badge-sm">Active</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-base-content/60">Role</span>
          <span>Admin</span>
        </div>
      </div>
    </div>
  )
}
