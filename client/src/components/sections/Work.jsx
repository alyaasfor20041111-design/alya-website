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
      <Link
        to="/work"
        className="group flex items-center gap-5 self-center rounded-full bg-navy py-2.5 ps-9 pe-2.5 text-cream shadow-[0_24px_50px_rgb(27_39_64/0.35)] ring-1 ring-white/10 transition hover:bg-night"
      >
        <span className="text-xl font-semibold md:text-2xl">كل الأعمال</span>
        <span dir="ltr" className="font-mono text-sm tracking-[3px] text-cream-soft">
          {twoDigits(projects.length)}
        </span>
        <span className="grid h-14 w-14 place-items-center rounded-full bg-pink text-2xl text-white transition group-hover:bg-pink-light">←</span>
      </Link>
    </section>
  )
}

export default Work
