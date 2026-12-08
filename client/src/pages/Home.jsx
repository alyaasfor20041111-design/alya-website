import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import TapeBand from '../components/sections/TapeBand'
import Achievements from '../components/sections/Achievements'
import Work from '../components/sections/Work'
import Articles from '../components/sections/Articles'
import Content from '../components/sections/Content'
import Process from '../components/sections/Process'
import Journey from '../components/sections/Journey'
import Contact from '../components/sections/Contact'
import { useLanguage } from '../i18n/language'

function Home() {
  const { t } = useLanguage()

  return (
    <>
      <title>{t.meta.title}</title>
      <meta name="description" content={t.meta.description} />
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
    </>
  )
}

export default Home
