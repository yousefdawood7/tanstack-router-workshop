import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_settings/payments/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_settings/payments/"!</div>
}
