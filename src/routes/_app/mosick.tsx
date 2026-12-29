import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/mosick')({
  component: RouteComponent,
})

function RouteComponent() {
  return <p>Welcome to Mosick!</p>
}
