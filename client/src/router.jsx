import { createBrowserRouter, Navigate } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'
import WorkPage from './pages/WorkPage'

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'work', element: <WorkPage /> },
      { path: 'work/:slug', element: <ProjectPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
