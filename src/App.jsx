
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

const App = () => {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return

    const target = document.getElementById(location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [location.hash, location.pathname])

  return (
    <>
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </>
  )
}

export default App
