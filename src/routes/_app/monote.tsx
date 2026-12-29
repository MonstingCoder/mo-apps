import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/monote')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <p>Welcome to MoNote!</p>
      <p>Notion inspired app.</p>
    </>
  )
}
