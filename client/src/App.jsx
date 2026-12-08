import Header from './components/layout/Header'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import TapeBand from './components/sections/TapeBand'
import Achievements from './components/sections/Achievements'
import Work from './components/sections/Work'
import Articles from './components/sections/Articles'

const sections = [
  { id: 'content', title: 'المحتوى' },
  { id: 'contact', title: 'تواصل' },
]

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
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="flex min-h-[70vh] items-center justify-center border-b border-line">
            <h2 className="font-ruqaa text-6xl font-bold">
              {s.title}
              <span className="text-pink">.</span>
            </h2>
          </section>
        ))}
      </main>
    </>
  )
}

export default App
