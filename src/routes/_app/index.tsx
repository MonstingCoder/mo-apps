import { createFileRoute, Navigate } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/')({ component: Home })

function Home() {
  return <Navigate to="/portfolio" />
}
