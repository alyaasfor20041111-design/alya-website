import { Outlet, ScrollRestoration } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import FloatingButtons from './components/layout/FloatingButtons'
import ChatBot from './components/layout/ChatBot'
import Splash from './components/layout/Splash'
import { useReveal } from './hooks/useReveal'
import { usePointerMotion } from './hooks/usePointerMotion'

function App() {
  useReveal()
  usePointerMotion()

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <FloatingButtons />
      <ChatBot />
      <ScrollRestoration />
      <Splash />
    </>
  )
}

export default App
