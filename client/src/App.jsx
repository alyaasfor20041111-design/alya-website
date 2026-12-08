import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import FloatingButtons from './components/layout/FloatingButtons'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import TapeBand from './components/sections/TapeBand'
import Achievements from './components/sections/Achievements'
import Work from './components/sections/Work'
import Articles from './components/sections/Articles'
import Content from './components/sections/Content'
import Process from './components/sections/Process'
import Journey from './components/sections/Journey'
import Contact from './components/sections/Contact'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <TapeBand />
        <Achievements />
        <Work />
        <Articles />
        <Content />
        <Process />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  )
}

export default App
