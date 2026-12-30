import { createFileRoute } from '@tanstack/react-router'
import { cn } from 'cn'
import { useReducer, useState } from 'react'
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

const COMPS = { Calculator, Calendar, WeatherApp }

function RouteComponent() {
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

const BTNS = [
  {
    label: 'AC',
    action: 'clear',
    className: 'col-span-2 dark:bg-orange-600',
  },
  {
    label: <LuDelete className="size-7" />,
    action: 'backspace',
    ariaLabel: 'Delete last input',
    className: 'col-span-2 dark:bg-orange-600',
  },
  { label: 1, action: 'input', value: '1', className: '' },
  { label: 2, action: 'input', value: '2', className: '' },
  { label: 3, action: 'input', value: '3', className: '' },
  {
    label: <LuPlus className="size-7" />,
    action: 'input',
    value: '+',
    ariaLabel: 'Add',
    className: 'dark:bg-yellow-400',
  },
  { label: 4, action: 'input', value: '4', className: '' },
  { label: 5, action: 'input', value: '5', className: '' },
  { label: 6, action: 'input', value: '6', className: '' },
  {
    label: <LuMinus className="size-7" />,
    action: 'input',
    value: '-',
    ariaLabel: 'Subtract',
    className: 'dark:bg-yellow-400',
  },
  { label: 7, action: 'input', value: '7', className: '' },
  { label: 8, action: 'input', value: '8', className: '' },
  { label: 9, action: 'input', value: '9', className: '' },
  {
    label: <LuX className="size-7" />,
    action: 'input',
    value: '*',
    ariaLabel: 'Multiply',
    className: 'dark:bg-yellow-400',
  },
  { label: 0, action: 'input', value: '0', className: '' },
  {
    label: <LuDot className="size-7" />,
    action: 'input',
    value: '.',
    ariaLabel: 'Decimal point',
    className: '',
  },
  {
    label: <LuEqual className="size-7" />,
    action: 'equals',
    ariaLabel: 'Equals',
    className: 'dark:bg-blue-500',
  },
  {
    label: <LuDivide className="size-7" />,
    action: 'input',
    value: '/',
    ariaLabel: 'Divide',
    className: 'dark:bg-yellow-400',
  },
] as const

type CalculatorState = {
  expression: string
  resultIsDisplayed: boolean
  error: boolean
}

type CalculatorAction =
  | { type: 'input'; value: string }
  | { type: 'clear' }
  | { type: 'backspace' }
  | { type: 'equals' }

const INITIAL_CALCULATOR_STATE: CalculatorState = {
  expression: '',
  resultIsDisplayed: false,
  error: false,
}

function Calculator() {
  const [state, dispatch] = useReducer(
    calculatorReducer,
    INITIAL_CALCULATOR_STATE,
  )

  return (
    <Card className="min-w-md rounded-4xl border-2 border-slate-600">
      <CardContent className="mx-3 flex min-h-28 items-center justify-end rounded-xl px-4 text-5xl font-medium tracking-wide dark:bg-slate-700">
        {state.error ? 'Error' : state.expression || '0'}
      </CardContent>
      <CardFooter className="grid grid-cols-4 gap-2">
        {BTNS.map((button) => (
          <Button
            key={button.action === 'input' ? button.value : button.action}
            className={cn('min-h-24 rounded-4xl text-2xl', button.className)}
            onClick={() => {
              if (button.action === 'clear') {
                dispatch({ type: 'clear' })
              } else if (button.action === 'backspace') {
                dispatch({ type: 'backspace' })
              } else if (button.action === 'equals') {
                dispatch({ type: 'equals' })
              } else {
                dispatch({ type: 'input', value: button.value })
              }
            }}
            {...('ariaLabel' in button
              ? { 'aria-label': button.ariaLabel }
              : {})}
          >
            {button.label}
          </Button>
        ))}
      </CardFooter>
    </Card>
  )
}

function calculatorReducer(
  state: CalculatorState,
  action: CalculatorAction,
): CalculatorState {
  if (action.type === 'clear') return INITIAL_CALCULATOR_STATE

  if (action.type === 'backspace') {
    if (state.error) return INITIAL_CALCULATOR_STATE
    return {
      expression: state.expression.slice(0, -1),
      resultIsDisplayed: false,
      error: false,
    }
  }

  if (action.type === 'equals') {
    if (state.error || state.resultIsDisplayed) return state
    const result = evaluateExpression(state.expression)
    if (result === null) return { ...state, error: true }
    return {
      expression: formatResult(result),
      resultIsDisplayed: true,
      error: false,
    }
  }

  const isStartingNumber = /^\d$/.test(action.value) || action.value === '.'
  if (state.error) {
    if (!isStartingNumber) return state
    return {
      expression: action.value === '.' ? '0.' : action.value,
      resultIsDisplayed: false,
      error: false,
    }
  }

  if (state.resultIsDisplayed && isStartingNumber) {
    return {
      expression: action.value === '.' ? '0.' : action.value,
      resultIsDisplayed: false,
      error: false,
    }
  }

  return {
    expression: appendInput(state.expression, action.value),
    resultIsDisplayed: false,
    error: false,
  }
}

function appendInput(expression: string, value: string) {
  const currentNumber = expression.match(/\d*\.?\d*$/)?.[0] ?? ''

  if (/^\d$/.test(value)) {
    if (currentNumber === '0') return `${expression.slice(0, -1)}${value}`
    return `${expression}${value}`
  }

  if (value === '.') {
    if (currentNumber.includes('.')) return expression
    return `${expression}${currentNumber ? '.' : '0.'}`
  }

  const lastCharacter = expression.at(-1)
  const endsWithOperator =
    lastCharacter !== undefined && '+-*/'.includes(lastCharacter)

  if (value === '+' || value === '-') {
    return `${expression}${value}`
  }

  if (value === '*' || value === '/') {
    if (!expression || endsWithOperator) return expression
    return `${expression}${value}`
  }

  return expression
}

function evaluateExpression(expression: string): number | null {
  if (!expression) return null

  let position = 0

  function parseExpression(): number | null {
    let value = parseTerm()
    if (value === null) return null

    while (expression[position] === '+' || expression[position] === '-') {
      const operator = expression[position]
      position += 1
      const right = parseTerm()
      if (right === null) return null
      value = operator === '+' ? value + right : value - right
      if (!Number.isFinite(value)) return null
    }

    return value
  }

  function parseTerm(): number | null {
    let value = parseUnary()
    if (value === null) return null

    while (expression[position] === '*' || expression[position] === '/') {
      const operator = expression[position]
      position += 1
      const right = parseUnary()
      if (right === null || (operator === '/' && right === 0)) return null
      value = operator === '*' ? value * right : value / right
      if (!Number.isFinite(value)) return null
    }

    return value
  }

  function parseUnary(): number | null {
    let sign = 1
    while (expression[position] === '+' || expression[position] === '-') {
      if (expression[position] === '-') sign *= -1
      position += 1
    }
    const value = parseNumber()
    return value === null ? null : sign * value
  }

  function parseNumber(): number | null {
    const start = position
    let digitCount = 0

    while (/\d/.test(expression[position] ?? '')) {
      position += 1
      digitCount += 1
    }

    if (expression[position] === '.') {
      position += 1
      while (/\d/.test(expression[position] ?? '')) {
        position += 1
        digitCount += 1
      }
    }

    if (digitCount === 0) return null

    const value = Number(expression.slice(start, position))
    return Number.isFinite(value) ? value : null
  }

  const result = parseExpression()
  return result !== null && position === expression.length ? result : null
}

function formatResult(value: number) {
  return String(Number(value.toPrecision(12)))
}

function Calendar() {
  return <p>Calendar</p>
}

function WeatherApp() {
  return <p>Weather App</p>
}
