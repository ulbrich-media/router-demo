import { Route as HomeRoute } from '@/routes/index.tsx'
import { useAuth } from '@/auth/AuthContext.tsx'
import { useRouter } from '@tanstack/react-router'

export function LoginPage() {
  const navigateToHome = HomeRoute.useNavigate()
  const { login } = useAuth()
  const router = useRouter()

  const onLogin = () => {
    login()
    router.invalidate()
    navigateToHome({ replace: true })
  }

  return (
    <div className="max-w-2xl mx-auto py-8">
      <h1 className="text-4xl font-bold">Login</h1>
      <p className="py-6">
        Authentication is necessary to be able to edit products.
      </p>
      <button className="btn btn-primary" onClick={() => onLogin()}>
        Login
      </button>
    </div>
  )
}
