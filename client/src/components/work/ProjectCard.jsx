import { Link } from 'react-router-dom'
import CardCover from './CardCover'
import StatusBadge from './StatusBadge'
import { useLanguage } from '../../i18n/language'

function ProjectCard({ project, heading: Heading = 'h3', compact }) {
  const { t } = useLanguage()

  return (
    <article data-reveal={compact ? undefined : true} className="group card-glow relative flex h-full flex-col overflow-hidden rounded-[28px] transition duration-500 hover:-translate-y-1 hover:shadow-deep">
      <CardCover project={project} />
      <div className={`flex grow flex-col gap-3 ${compact ? 'p-5' : 'p-7'}`}>
        {!compact && (
          <div className="flex min-h-7 items-center justify-between gap-3">
            <span dir="ltr" className="font-mono text-sm text-soft">
              {[project.number, project.year].filter(Boolean).join(' · ')}
            </span>
            <StatusBadge project={project} />
          </div>
        )}
        <Heading className={`font-semibold ${compact ? 'text-xl' : 'text-2xl'}`}>{project.title}</Heading>
        {!compact && <p className="line-clamp-2 text-mut">{project.summary}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-[15px]">
          <span className="text-mut">{t.work.categories[project.category]}</span>
          {project.building ? (
            <span className="font-semibold text-soft">{t.work.soon}</span>
          ) : (
            <Link to={`/work/${project.slug}`} className="font-semibold transition-colors after:absolute after:inset-0 hover:text-pink">
              {t.work.details}
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
