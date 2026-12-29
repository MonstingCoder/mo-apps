import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/playground')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex flex-col items-center gap-5">
      <Calc />
      <Calendar />
      <WeatherApp />
    </div>
  )
}

function Calc() {
  return <p>Calculator</p>
}

function Calendar() {
  return <p>Calendar</p>
}

function WeatherApp() {
  return <p>Weather App</p>
}
