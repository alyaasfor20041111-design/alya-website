import { Link } from 'react-router-dom'
import SectionTitle from '../ui/SectionTitle'
import ProjectSlider from '../work/ProjectSlider'
import { useProjects } from '../../i18n/content'
import { useLanguage } from '../../i18n/language'

function Work() {
  const { t } = useLanguage()
  const projects = useProjects()
  const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)]

  return (
    <section id="work" className="wrap flex flex-col gap-16 py-28 md:py-[140px]">
      <SectionTitle number="03" label="SELECTED WORK" title={t.work.title} note={t.work.note} />
      <ProjectSlider projects={ordered} label={t.work.title} />
      <Link to="/work" className="group self-center rounded-full border border-navy p-1.5 dark:border-cream-soft">
        <span className="flex items-center gap-3.5 rounded-full bg-navy px-9 py-4 text-xl font-semibold text-cream transition group-hover:bg-night md:text-2xl">
          {t.work.allButton}
          <span className="text-sun">{t.ui.next}</span>
        </span>
      </Link>
    </section>
  )
}

export default Work
