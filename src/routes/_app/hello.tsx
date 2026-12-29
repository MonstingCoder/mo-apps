import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/hello')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <p>Wellcome to hello!</p>
      <p>(Whatsapp + Twitter + Zoom) in 1 place.</p>
      <p>You can chat with people or make some chirps :)</p>
    </>
  )
}
