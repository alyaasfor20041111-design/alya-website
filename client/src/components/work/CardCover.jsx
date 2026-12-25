import { useLanguage } from '../../i18n/language'

function CardCover({ project, className = 'aspect-[16/10]' }) {
  const { t } = useLanguage()

  return (
    <div className={`relative overflow-hidden bg-tint px-6 pt-6 sm:px-8 sm:pt-8 ${className}`} style={{ backgroundImage: `radial-gradient(120% 90% at 50% 120%, color-mix(in srgb, ${project.color} 26%, transparent), transparent 70%)` }}>
      <div className="flex h-full flex-col overflow-hidden rounded-t-2xl border border-b-0 border-line bg-card shadow-[0_-6px_30px_rgb(27_39_64/0.08)] transition duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] group-hover:-translate-y-1.5">
        <span aria-hidden="true" className="flex h-6 shrink-0 items-center gap-1.5 border-b border-line px-3">
          <i className="size-2 rounded-full bg-pink/70" />
          <i className="size-2 rounded-full bg-sun" />
          <i className="size-2 rounded-full bg-leaf/70" />
        </span>
        {project.image && <img src={project.image} alt={t.work.homeAlt(project.title)} loading="lazy" decoding="async" className="min-h-0 w-full grow object-cover object-top" />}
      </div>
    </div>
  )
}

export default CardCover
