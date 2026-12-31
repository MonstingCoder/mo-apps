import { createFileRoute } from '@tanstack/react-router'
import { cn } from 'cn'
import { cloneElement, useReducer, useState } from 'react'
import {
  LuDelete,
  LuDivide,
  LuDot,
  LuEqual,
  LuMinus,
  LuPlus,
  LuX,
} from 'react-icons/lu'

import { Button } from '#/components/ui/button'
import { Card, CardContent, CardFooter } from '#/components/ui/card'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'

export const Route = createFileRoute('/_app/playground')({
  component: RouteComponent,
})

function RouteComponent() {
  const COMPS = { Calculator, Calendar, WeatherApp }

  const [name, setName] = useState<keyof typeof COMPS | null>(null)
  const Comp = name && COMPS[name]

  return (
    <div className="flex flex-col items-center gap-5">
      <Select value={name} onValueChange={(val) => setName(val)}>
        <SelectTrigger className="min-w-md">
          <SelectValue placeholder="Select component to show" />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          <SelectGroup>
            <SelectLabel>Components</SelectLabel>
            {Object.entries(COMPS).map(([key]) => (
              <SelectItem key={key} value={key}>
                {key}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      {Comp && <Comp />}
    </div>
  )
}

function Calculator() {
  const BTNS = [
    { label: 'AC' },
    { label: LuDelete, val: 'del' },
    { label: 1 },
    { label: 2 },
    { label: 3 },
    { label: LuPlus, val: '+' },
    { label: 4 },
    { label: 5 },
    { label: 6 },
    { label: LuMinus, val: '-' },
    { label: 7 },
    { label: 8 },
    { label: 9 },
    { label: LuX, val: 'x' },
    { label: 0 },
    { label: LuDot, val: '.' },
    { label: LuEqual, val: '=' },
    { label: LuDivide, val: ':' },
  ] as const

  const evaluateExpression = (expression: string): string | null => {
    const trimmedExpression = expression.trim()
    if (trimmedExpression === '') {
      return '0'
    }

    const tokens = trimmedExpression.split(/\s+/)
    let index = 0

    function parseOperand(): number | null {
      let sign = 1
      if (tokens[index] === '-') {
        sign = -1
        index += 1
      }

      const token = tokens[index]
      if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(token)) {
        return null
      }

      index += 1
      const value = sign * Number(token)
      return Number.isFinite(value) ? value : null
    }

    function parseMultiplication(): number | null {
      let value = parseOperand()
      if (value === null) {
        return null
      }

      while (tokens[index] === 'x' || tokens[index] === ':') {
        const operator = tokens[index]
        index += 1

        const next = parseOperand()
        if (next === null || (operator === ':' && next === 0)) {
          return null
        }

        value = operator === 'x' ? value * next : value / next
        if (!Number.isFinite(value)) {
          return null
        }
      }

      return value
    }

    function parseAddition(): number | null {
      let value = parseMultiplication()
      if (value === null) {
        return null
      }

      while (tokens[index] === '+' || tokens[index] === '-') {
        const operator = tokens[index]
        index += 1

        const next = parseMultiplication()
        if (next === null) {
          return null
        }

        value = operator === '+' ? value + next : value - next
        if (!Number.isFinite(value)) {
          return null
        }
      }

      return value
    }

    const result = parseAddition()
    if (result === null || index !== tokens.length) {
      return null
    }

    return String(Number(result.toPrecision(12)))
  }
  const [display, dispatch] = useReducer(
    (prev, action: { val: string | number } | 'del' | 'clear' | 'calc') => {
      let prev_ = prev
      switch (action) {
        case 'del':
          if (prev_ === 'Error') {
            prev_ = ''
            break
          }
          if (prev_.at(-1) === ' ') {
            prev_ = prev_.slice(0, -2)
            break
          }

          prev_ = prev_.slice(0, -1)
          break
        case 'clear':
          prev_ = ''
          break
        case 'calc':
          prev_ = evaluateExpression(prev_) ?? 'Error'
          break
        default:
          if (prev_ === 'Error') {
            prev_ = ''
          }
          if (typeof action.val === 'string' && action.val != '.') {
            prev_ = `${prev_} ${action.val} `.trimStart()
            break
          }

          prev_ = `${prev_}${action.val}`
      }

      return prev_
    },
    '',
  )

  return (
    <Card className="w-full max-w-md rounded-4xl border-2 border-slate-600">
      <CardContent className="mx-3 flex min-h-28 items-center justify-end rounded-xl px-4 text-5xl font-medium tracking-wide dark:bg-slate-700">
        {display === '' ? 0 : display}
      </CardContent>
      <CardFooter className="grid grid-cols-4">
        {BTNS.map((btn, idx) => {
          if ('val' in btn) {
            const { label: Icon, val } = btn
            return (
              <Button
                key={idx}
                onClick={() => {
                  if (val === 'del') {
                    dispatch('del')
                    return
                  }
                  if (val === '=') {
                    dispatch('calc')
                    return
                  }

                  dispatch({ val })
                }}
              >
                <Icon className="size-8" />
              </Button>
            )
          }

          const { label } = btn
          return (
            <Button
              key={idx}
              className="text-3xl"
              onClick={() => {
                if (label === 'AC') {
                  dispatch('clear')
                  return
                }
                dispatch({ val: label })
              }}
            >
              {label}
            </Button>
          )
        }).map((val, idx) =>
          cloneElement(val, {
            className: cn(
              val.props.className,
              'rounded-4xl min-h-25 border-8',
              idx == 0 && 'dark:bg-red-500',
              idx == 1 && 'dark:bg-orange-500',
              idx < 2 && 'col-span-2',
              idx === 16 && 'dark:bg-sky-600',
              [5, 9, 13, 17].includes(idx) && 'dark:bg-yellow-300',
              [2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15].includes(idx) &&
                'dark:bg-slate-300',
            ),
          }),
        )}
      </CardFooter>
    </Card>
  )
}

function Calendar() {
  return <p>Calendar</p>
}

function WeatherApp() {
  return <p>Weather App</p>
}
