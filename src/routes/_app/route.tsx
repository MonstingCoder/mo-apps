import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import { createClientOnlyFn } from '@tanstack/react-start'
import { cn } from 'cn'
import { useEffect, useRef, useState } from 'react'
import { LuArrowDown, LuArrowUp, LuHouse, LuMoon, LuSun } from 'react-icons/lu'

export const Route = createFileRoute('/_app')({
  component: RouteComponent,
})

const SIZE = 25
const getLightMode = createClientOnlyFn(() =>
  window.matchMedia('(prefers-color-scheme: light)'),
)

function RouteComponent() {
  const ref = useRef<HTMLDivElement>(null)
  const [isLight, setIsLight] = useState(true)

  useEffect(() => {
    setIsLight(getLightMode().matches)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('dark', !isLight)
  }, [isLight])

  const handler = (top: number) =>
    ref.current?.scrollTo({
      top,
      behavior: 'smooth',
    })

  return (
    <>
      <div
        className={cn(
          'flex h-screen flex-col gap-5',
          'bg-background',
          'text-foreground',
        )}
      >
        <header className="flex items-center gap-1 border-b border-slate-400 p-3 dark:border-slate-600">
          <button onClick={() => setIsLight((prev) => !prev)}>
            {isLight ? (
              <LuSun size={SIZE} className="animate-[spin_650ms_ease]" />
            ) : (
              <LuMoon size={SIZE} className="animate-[spin_650ms_ease]" />
            )}
          </button>
          <span className="mx-auto text-3xl font-extralight tracking-widest uppercase select-none">
            Nice web app
          </span>
          <button onClick={() => handler(0)}>
            <LuArrowUp size={SIZE} />
          </button>
          <Link to="/portfolio" activeProps={{ className: 'hidden' }}>
            <LuHouse size={SIZE} />
          </Link>
          <button onClick={() => handler(ref.current!.scrollHeight)}>
            <LuArrowDown size={SIZE} />
          </button>
        </header>
        <div ref={ref} className="flex-1 overflow-auto px-2">
          <Outlet />
        </div>
      </div>
    </>
  )
}
