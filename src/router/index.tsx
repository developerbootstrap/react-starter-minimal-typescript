import { RouterProvider } from 'react-router'
import { router } from './routes'

// Router component with error boundary
export default function AppRouter() {
  return <RouterProvider router={router} />
}
