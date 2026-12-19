import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings_/privacy')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/settings_/privacy"!</div>
}
