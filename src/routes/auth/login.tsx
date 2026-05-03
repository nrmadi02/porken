import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import AuthPageLayout from '#/components/auth/AuthPageLayout'
import LoginForm from '#/components/auth/LoginForm'
import SocialLoginButtons from '#/components/auth/SocialLoginButtons'
import { getCurrentUser } from '#/lib/auth-guard'

export const Route = createFileRoute('/auth/login')({
  beforeLoad: async ({ search }) => {
    const user = await getCurrentUser()
    if (user) {
      const redirectTo = (search as { redirect?: string })?.redirect ?? '/'
      throw redirect({ to: redirectTo })
    }
  },
  component: AuthLoginPage,
})

function AuthLoginPage() {
  const navigate = useNavigate()

  return (
    <AuthPageLayout>
      <LoginForm onSuccess={() => navigate({ to: '/' })} />

      <SocialLoginButtons
        onError={(msg) => {
          console.error(msg)
        }}
      />
    </AuthPageLayout>
  )
}
