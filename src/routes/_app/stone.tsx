import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/stone')({
  component: RouteComponent,
})

function RouteComponent() {
  return <p>Hello iam stone...</p>
}
