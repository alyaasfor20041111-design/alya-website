import { Link } from 'react-router-dom'
import SectionTitle from '../ui/SectionTitle'
import FeaturedProject from '../work/FeaturedProject'
import ProjectCard from '../work/ProjectCard'
import { projects } from '../../data/projects'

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
      <Link to="/work" className="group self-center rounded-full border border-navy p-1.5 dark:border-cream-soft">
        <span className="flex items-center gap-3.5 rounded-full bg-navy px-9 py-4 text-xl font-semibold text-cream transition group-hover:bg-night md:text-2xl">
          كل الأعمال
          <span className="text-sun">←</span>
        </span>
      </Link>
    </section>
  )
}

export default Work
