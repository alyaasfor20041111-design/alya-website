import Header from './components/layout/Header'

const sections = [
  { id: 'about', title: 'عنّي' },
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
      <main id="top">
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
