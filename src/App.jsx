import { useEffect, useState } from 'react'
import Home from './Pages/Home/Home'
import Services from './Pages/Services/Services'
import About from './Pages/About/About'
import Contact from './Pages/Contact/Contact'
import PrivacyPolicy from './Pages/PrivacyPolicy/PrivacyPolicy'
import TermsConditions from './Pages/TermsConditions/TermsConditions'

function App() {
  const [currentPath, setCurrentPath] = useState(
    () => window.location.pathname || '/',
  )

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/')
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (path) => {
    if (path === currentPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.history.pushState({}, '', path)
    setCurrentPath(path)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (currentPath === '/services') {
    return <Services onNavigate={navigate} />
  }

  if (currentPath === '/about') {
    return <About onNavigate={navigate} />
  }

  if (currentPath === '/contact') {
    return <Contact onNavigate={navigate} />
  }

  if (currentPath === '/privacy-policy') {
    return <PrivacyPolicy onNavigate={navigate} />
  }

  if (currentPath === '/terms-conditions') {
    return <TermsConditions onNavigate={navigate} />
  }

  return <Home onNavigate={navigate} />
}

export default App
