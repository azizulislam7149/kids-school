import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Nursery from './pages/Nursery.jsx'
import Kg from './pages/Kg.jsx'
import ClassOne from './pages/ClassOne.jsx'
import ClassTwo from './pages/ClassTwo.jsx'
import ClassThree from './pages/ClassThree.jsx'
import ClassFour from './pages/ClassFour.jsx'
import ClassFive from './pages/ClassFive.jsx'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'
import Classes from './pages/Classes.jsx'
import AdminPanel from './pages/AdminPanel.jsx'
import TeacherPanel from './pages/TeacherPanel.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'classes', element: <Classes /> },
      { path: 'admin-panel', element: <AdminPanel /> },
      { path: 'teacher-panel', element: <TeacherPanel /> },
      { path: 'nursery', element: <Nursery /> },
      { path: 'kg', element: <Kg /> },
      { path: 'class-one', element: <ClassOne /> },
      { path: 'class-two', element: <ClassTwo /> },
      { path: 'class-three', element: <ClassThree /> },
      { path: 'class-four', element: <ClassFour /> },
      { path: 'class-five', element: <ClassFive /> },
      { path: 'login', element: <Login /> },
      { path: 'signup', element: <Login /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
