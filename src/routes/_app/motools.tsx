import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/motools')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <p>Welcome to MoTools!</p>
      <p>You can Convert or Edit your file.</p>
    </>
  )
}
