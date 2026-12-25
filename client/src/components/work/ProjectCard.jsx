import { Link } from 'react-router-dom'
import CardCover from './CardCover'
import StatusBadge from './StatusBadge'
import { useLanguage } from '../../i18n/language'

function ProjectCard({ project }) {
  const { t } = useLanguage()

  return (
    <article data-reveal data-tilt className="card-glow flex h-full flex-col overflow-hidden rounded-[30px]">
      <CardCover project={project} />
      <div className="flex grow flex-col gap-2.5 p-[30px]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow" style={{ color: project.color }}>
            {t.work.categories[project.category]}
          </span>
          <StatusBadge project={project} />
        </div>
        <h3 className="text-[26px] font-semibold">{project.title}</h3>
        <p className="text-base text-mut">{project.summary}</p>
        {!project.building && (
          <Link to={`/work/${project.slug}`} className="mt-auto self-start py-2.5 text-base font-semibold hover:text-pink">
            {t.work.details}
          </Link>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
