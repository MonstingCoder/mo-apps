import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/moss')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <p>Welcome to MoSS!</p>
      <p>Classroom + Advance school management system.</p>
    </>
  )
}
