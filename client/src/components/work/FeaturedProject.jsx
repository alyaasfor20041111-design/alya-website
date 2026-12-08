import BrowserFrame from './BrowserFrame'
import ProjectLinks from './ProjectLinks'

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
        <h3 className="font-ruqaa text-5xl leading-[1.1] font-bold md:text-[58px]">{project.title}</h3>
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

        <ProjectLinks project={project} details className="mt-auto" />
      </div>
    </article>
  )
}

export default FeaturedProject
