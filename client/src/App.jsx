import Header from './components/layout/Header'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import TapeBand from './components/sections/TapeBand'

const sections = [
  { id: 'awards', title: 'الإنجازات' },
  { id: 'work', title: 'الأعمال' },
  { id: 'articles', title: 'المقالات' },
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
