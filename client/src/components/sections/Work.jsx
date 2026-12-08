import { Link } from 'react-router-dom'
import SectionTitle from '../ui/SectionTitle'
import FeaturedProject from '../work/FeaturedProject'
import ProjectCard from '../work/ProjectCard'
import { projects } from '../../data/projects'
import { twoDigits } from '../../utils/format'

const HOME_LIMIT = 4

function Work() {
  const featured = projects.find((p) => p.featured)
  const others = projects.filter((p) => !p.featured).slice(0, HOME_LIMIT)

  return (
    <section id="work" className="wrap flex flex-col gap-16 py-28 md:py-[140px]">
      <SectionTitle number="03" label="SELECTED WORK" title="أعمال مختارة" note="مشاريع حقيقية لناس حقيقيين — من أول فكرة لحد النشر." />
      <FeaturedProject project={featured} />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {others.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      <Link to="/work" className="group flex flex-col items-center gap-2.5 self-center">
        <span className="flex items-center gap-3 border-b-2 border-pink pb-1.5 text-3xl font-semibold transition group-hover:text-pink md:text-4xl">
          شوف كل الأعمال
          <span className="text-pink">←</span>
        </span>
        <span dir="ltr" className="font-mono text-xs tracking-[4px] text-soft">
          {twoDigits(projects.length)} PROJECTS
        </span>
      </Link>
    </section>
  )
}

export default Work
