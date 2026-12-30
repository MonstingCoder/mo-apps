import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { Fragment } from 'react/jsx-runtime'

const ITEMS = [
  { id: 1, name: 'macbook pro m6 max 16 inch' },
  { id: 2, name: 'iphone 16 pro 2 tb' },
]

const getItems = createServerFn({ method: 'GET' }).handler(() => ({
  items: ITEMS,
}))

export const Route = createFileRoute('/_app/mostore')({
  component: RouteComponent,
  loader: async () => await getItems(),
})

function RouteComponent() {
  const { items } = Route.useLoaderData()
  return (
    <>
      <p className="mx-auto mb-5 w-fit text-3xl font-light tracking-widest">
        Welcome to MoStore!
      </p>
      {items.map(({ id, name }) => (
        <Fragment key={id}>
          <p className="capitalize">
            {id}. {name}
          </p>
        </Fragment>
      ))}
    </>
  )
}
