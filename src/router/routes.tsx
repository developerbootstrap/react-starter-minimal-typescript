import { createBrowserRouter } from 'react-router'

// Route components
import HomeView from '../views/HomeView'
import AboutView from '../views/AboutView'
import NotFoundView from '../views/NotFoundView'
import App from '../App'

// Define routes
export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomeView />
      },
      {
        path: 'about',
        element: <AboutView />
      },
      {
        path: '*',
        element: <NotFoundView />
      }
    ]
  }
])
