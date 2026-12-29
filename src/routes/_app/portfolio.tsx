import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/portfolio')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <ul className="list-disc list-inside">
      <li>
        <Link to="/playground" className="link link-hover">
          Playground
        </Link>
      </li>
      <li>
        <Link to="/hello" className="link link-hover">
          Hello
        </Link>
      </li>
      <li>
        <Link to="/movie" className="link link-hover">
          MoVie
        </Link>
      </li>
      <li>
        <Link to="/monote" className="link link-hover">
          MoNote
        </Link>
      </li>
      <li>
        <Link to="/moss" className="link link-hover">
          MoSS
        </Link>
      </li>
    </ul>
  )
}
