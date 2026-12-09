import { useLanguage } from '../../i18n/language'

function CardCover({ project, className = 'h-[220px]' }) {
  const { t } = useLanguage()
  const number = <span className="absolute start-5 top-2.5 font-mono text-[70px] leading-none text-white/20">{project.number}</span>

  if (project.image) {
    return (
      <div className={`relative overflow-hidden bg-leaf ${className}`}>
        <img src={project.image} alt={t.work.homeAlt(project.title)} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
        {number}
      </div>
    )
  }

  return (
    <div className={`stripes relative flex flex-col ${className} items-center justify-center gap-2.5 text-white`} style={{ backgroundColor: project.color }}>
      {number}
      <span dir="ltr" className="font-hand text-[42px] leading-none">
        {project.note}
      </span>
      <span className="rounded-full bg-white/20 px-3.5 py-0.5 text-sm font-bold">{project.status}</span>
    </div>
  )
}

export default CardCover
