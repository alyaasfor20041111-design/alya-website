import SectionTitle from '../ui/SectionTitle'
import { projects } from '../../data/projects'

function BrowserFrame({ project }) {
  return (
    <div className="relative flex min-h-[320px] min-w-0 flex-[1_1_620px] items-end overflow-hidden rounded-card bg-leaf bg-[radial-gradient(circle_at_80%_0%,rgb(255_255_255/0.25),transparent_50%)] px-6 pt-14 md:px-11">
      <span className="absolute top-3.5 right-7 font-mono text-[130px] leading-none text-white/15">{project.number}</span>

      <div className="relative w-full overflow-hidden rounded-t-2xl shadow-[0_-10px_50px_rgb(0_0_0/0.25)]">
        <div dir="ltr" className="flex items-center gap-2 border-b border-[#E6E6E6] bg-white px-3.5 py-2.5">
          <i className="h-[11px] w-[11px] rounded-full bg-pink" />
          <i className="h-[11px] w-[11px] rounded-full bg-orange" />
          <i className="h-[11px] w-[11px] rounded-full bg-leaf" />
          <span className="ml-3 grow rounded-lg bg-[#F2F2F2] px-3 py-0.5 font-mono text-xs text-[#6B6B6B]">{project.slug}</span>
        </div>
        <img src={project.image} alt={`الصفحة الرئيسية لـ ${project.title}`} className="block w-full" />
      </div>

      <div className="absolute bottom-6 left-6 hidden h-[300px] w-[150px] rounded-[30px] bg-navy p-2 shadow-[0_30px_60px_rgb(0_0_0/0.45)] sm:block">
        <div className="h-full w-full overflow-hidden rounded-[23px] bg-white">
          <img src={project.image} alt={`${project.title} على الموبايل`} className="h-full w-full object-cover object-[75%_top]" />
        </div>
      </div>
    </div>
  )
}

function FeaturedProject({ project }) {
  const facts = [
    { label: 'المشكلة', value: project.problem, color: 'text-pink' },
    { label: 'الحل', value: project.solution, color: 'text-orange' },
    { label: 'لمين', value: project.audience, color: 'text-leaf' },
  ]

  return (
    <article className="card-glow flex flex-wrap items-stretch gap-5 rounded-[40px] p-[18px] shadow-deep">
      <BrowserFrame project={project} />

      <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-[18px] px-4 py-6 md:px-[26px] md:py-[30px]">
        <span className="self-start rounded-full bg-sun px-4 py-1 text-sm font-bold text-navy">{project.badge}</span>
        <h3 className="font-ruqaa text-5xl leading-[1.1] font-bold md:text-[58px]">
          <a href={`/work/${project.slug}`} className="hover:text-pink">
            {project.title}
          </a>
        </h3>
        <p className="text-lg text-mut">{project.summary}</p>

        <dl className="flex flex-col border-b border-line text-base">
          {facts.map((f) => (
            <div key={f.label} className="grid grid-cols-[90px_1fr] gap-3.5 border-t border-line py-[13px]">
              <dt className={`font-semibold ${f.color}`}>{f.label}</dt>
              <dd className="text-mut">{f.value}</dd>
            </div>
          ))}
        </dl>

        <p dir="ltr" className="text-right font-mono text-sm text-soft">
          {project.stack.join(' · ')}
        </p>

        <div className="mt-auto flex flex-wrap gap-3">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="rounded-[14px] bg-ink px-[26px] py-[13px] font-bold text-bg transition hover:-translate-y-0.5">
              زيارة الموقع ↗
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="rounded-[14px] border border-line px-6 py-3 font-semibold transition hover:border-pink">
              الكود ↗
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function ProjectCard({ project }) {
  const { label, ...link } = project.liveUrl
    ? { href: project.liveUrl, target: '_blank', rel: 'noreferrer', label: 'زيارة الموقع ↗' }
    : { href: `/work/${project.slug}`, label: 'التفاصيل ←' }

  return (
    <article className="card-glow flex flex-col overflow-hidden rounded-[30px]">
      <div className="stripes relative flex h-[220px] flex-col items-center justify-center gap-2.5 text-white" style={{ backgroundColor: project.color }}>
        <span className="absolute top-2.5 right-5 font-mono text-[70px] leading-none text-white/20">{project.number}</span>
        <span dir="ltr" className="font-hand text-[42px] leading-none">
          {project.note}
        </span>
        <span className="rounded-full bg-white/20 px-3.5 py-0.5 text-sm font-bold">{project.status}</span>
      </div>
      <div className="flex grow flex-col gap-2.5 p-[30px]">
        <span className="eyebrow" style={{ color: project.color }}>
          {project.tag}
        </span>
        <h3 className="text-[26px] font-semibold">{project.title}</h3>
        <p className="text-base text-mut">{project.summary}</p>
        <a {...link} className="mt-auto text-base font-semibold hover:text-pink">
          {label}
        </a>
      </div>
    </article>
  )
}

function Work() {
  const featured = projects.find((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="work" className="wrap flex flex-col gap-16 py-28 md:py-[140px]">
      <SectionTitle number="03" label="SELECTED WORK" title="أعمال مختارة" note="مشاريع حقيقية لناس حقيقيين — من أول فكرة لحد النشر." />
      <FeaturedProject project={featured} />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {others.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  )
}

export default Work
