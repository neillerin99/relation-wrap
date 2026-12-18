import { createFileRoute } from '@tanstack/react-router'
import Home from '../pages/Home'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      {
        name: "Neil & Kistler",
        content: "Neil and Kistler's 2026 Journey",
      },
      {
        title: "Neil & Kistler",
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return <Home />
}
