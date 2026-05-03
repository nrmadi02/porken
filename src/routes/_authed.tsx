import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import { getCurrentUser } from '#/lib/auth-guard'

export const Route = createFileRoute('/_authed')({
  beforeLoad: async ({ location }) => {
    const user = await getCurrentUser()

    if (!user) {
      throw redirect({
        to: '/auth/login',
        search: { redirect: location.href },
      })
    }

    return { user }
  },
  component: AuthedLayout,
})

function AuthedLayout() {
  return <Outlet />
}
