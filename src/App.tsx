import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AuthPage } from './auth/AuthPage.tsx'
import { CodePage } from './auth/CodePage.tsx'
import { SuccessPage } from './auth/SuccessPage.tsx'

const router = createBrowserRouter([
  { path: '/', element: <AuthPage /> },
  { path: '/auth/code', element: <CodePage /> },
  { path: '/auth/success', element: <SuccessPage /> },
])

export default function App() {
  return <RouterProvider router={router} />
}
