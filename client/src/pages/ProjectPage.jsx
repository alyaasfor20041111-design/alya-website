import { Link, Navigate, useParams } from 'react-router-dom'
import BrowserFrame from '../components/work/BrowserFrame'
import CardCover from '../components/work/CardCover'
import ProjectLinks from '../components/work/ProjectLinks'
import StatusBadge from '../components/work/StatusBadge'
import { projectFacts } from '../components/work/facts'
import { useProjects } from '../i18n/content'
import { useLanguage } from '../i18n/language'
import { twoDigits } from '../utils/format'

function Section({ number, title, children }) {
  return (
    <section data-reveal className="grid gap-4 border-t border-line py-10 md:grid-cols-[260px_1fr] md:gap-10">
      <h2 className="flex items-baseline gap-3 text-2xl font-semibold">
        <span dir="ltr" className="font-mono text-sm text-pink">
          {number}
        </span>
        {title}
      </h2>
      <div className="text-lg leading-relaxed text-mut">{children}</div>
    </section>
  )
}

function ProjectPage() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const project = useProjects().find((p) => p.slug === slug)
  if (!project) return <Navigate to="/work" replace />

  const labels = t.work.sections
  const facts = projectFacts(project, t.work.facts)

  const sections = [
    { title: labels.idea, body: <p>{project.idea ?? project.summary}</p> },
    facts.length > 0 && {
      title: labels.problemSolution,
      body: (
        <dl className="flex flex-col">
          {facts.map((f) => (
            <div key={f.label} className="grid grid-cols-[90px_1fr] gap-3.5 border-b border-line py-3 last:border-0">
              <dt className={`font-semibold ${f.color}`}>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    project.role && { title: labels.role, body: <p>{project.role}</p> },
    project.features && {
      title: labels.features,
      body: (
        <ul className="grid gap-3 sm:grid-cols-2">
          {project.features.map((f) => (
            <li key={f} className="flex gap-3">
              <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-pink" />
              {f}
            </li>
          ))}
        </ul>
      ),
    },
    project.steps && {
      title: labels.steps,
      body: (
        <ol className="flex flex-col gap-4">
          {project.steps.map((step, i) => (
            <li key={step.title} className="flex items-start gap-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink font-mono text-sm text-bg">{i + 1}</span>
              <span>
                <b className="block text-ink">{step.title}</b>
                {step.text}
              </span>
            </li>
          ))}
        </ol>
      ),
    },
    project.stack && {
      title: labels.stack,
      body: (
        <ul className="flex flex-wrap gap-2.5">
          {project.stack.map((t) => (
            <li key={t} className="rounded-full border border-line bg-tint px-4 py-1.5 font-mono text-sm text-ink">
              {t}
            </li>
          ))}
        </ul>
      ),
    },
  ].filter(Boolean)

  return (
    <article className="wrap flex flex-col gap-14 py-16 md:py-24">
      <title>{`${project.title} — ${t.meta.suffix}`}</title>
      <Link to="/work" className="inline-flex min-h-11 items-center self-start font-semibold text-mut hover:text-pink">
        {t.work.back}
      </Link>

      <header className="flex flex-wrap items-center gap-10">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-sun px-4 py-1 text-sm font-bold text-navy">{project.badge ?? project.tag}</span>
            <StatusBadge project={project} />
          </div>
          <h1 className="font-ruqaa text-6xl leading-[1.1] font-bold md:text-7xl">
            {project.title}
            <span className="text-pink">.</span>
          </h1>
          <p className="text-xl text-mut">{project.summary}</p>
          <ProjectLinks project={project} />
        </div>
        {project.image ? <BrowserFrame project={project} /> : <CardCover project={project} className="h-[320px] min-w-0 flex-[1_1_620px] rounded-card" />}
      </header>

      <div>
        {sections.map((s, i) => (
          <Section key={s.title} number={twoDigits(i + 1)} title={s.title}>
            {s.body}
          </Section>
        ))}
      </div>

      {project.gallery && (
        <section className="flex flex-col gap-6">
          <h2 className="text-2xl font-semibold">{t.work.gallery}</h2>
          <div data-reveal-group className="grid gap-5 md:grid-cols-2">
            {project.gallery.map((src, i) => (
              <a key={src} href={src} target="_blank" rel="noreferrer" data-tilt className="card-glow overflow-hidden rounded-[24px] first:md:col-span-2">
                <img src={src} alt={t.work.shot(project.title, i + 1)} loading="lazy" className="block w-full" />
              </a>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}

export default ProjectPage
