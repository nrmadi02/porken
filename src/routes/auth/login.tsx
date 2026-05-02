import { createFileRoute, useNavigate } from '@tanstack/react-router'
import AuthPageLayout from '#/components/auth/AuthPageLayout'
import LoginForm from '#/components/auth/LoginForm'
import SocialLoginButtons from '#/components/auth/SocialLoginButtons'
import { authClient } from '#/lib/auth-client'

export const Route = createFileRoute('/auth/login')({
  component: AuthLoginPage,
})

function AuthLoginPage() {
  const navigate = useNavigate()
  const { data: session } = authClient.useSession()

  // Redirect if already logged in
  if (session?.user) {
    navigate({ to: '/' })
    return null
  }

  return (
    <AuthPageLayout>
      <LoginForm onSuccess={() => navigate({ to: '/' })} />

      <SocialLoginButtons
        onError={(msg) => {
          // Pass error up - for now just log it
          console.error(msg)
        }}
      />
    </AuthPageLayout>
  )
}
