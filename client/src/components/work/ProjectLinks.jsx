import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/language'

const primary = 'rounded-[14px] bg-ink px-[26px] py-[13px] font-bold text-bg transition hover:opacity-90'
const secondary = 'rounded-[14px] border border-line px-6 py-3 font-semibold transition hover:border-pink'

function ProjectLinks({ project, details, className = '' }) {
  const { t } = useLanguage()

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {details && (
        <Link to={`/work/${project.slug}`} className={primary}>
          {t.work.details}
        </Link>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className={details ? secondary : primary}>
          {t.work.visit}
        </a>
      )}
      {project.repoUrl && (
        <a href={project.repoUrl} target="_blank" rel="noreferrer" className={secondary}>
          {t.work.code}
        </a>
      )}
    </div>
  )
}

export default ProjectLinks
