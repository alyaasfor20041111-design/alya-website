import { createBrowserRouter, Navigate } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'

const page = (load) => async () => ({ Component: (await load()).default })

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'work', lazy: page(() => import('./pages/WorkPage')) },
      { path: 'work/:slug', lazy: page(() => import('./pages/ProjectPage')) },
      { path: 'articles', lazy: page(() => import('./pages/ArticlesPage')) },
      { path: 'articles/:slug', lazy: page(() => import('./pages/ArticlePage')) },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
