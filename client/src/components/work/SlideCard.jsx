import { Link } from 'react-router-dom'
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import CardCover from './CardCover'
import { useLanguage } from '../../i18n/language'

function SlideCard({ project, active }) {
  const { t, dir } = useLanguage()
  const Arrow = dir === 'rtl' ? IconArrowLeft : IconArrowRight

  return (
    <article
      style={{ boxShadow: active ? `0 28px 50px -26px color-mix(in srgb, ${project.color} 75%, transparent)` : undefined }}
      className={`group relative flex h-full flex-col gap-4 rounded-[32px] border border-line bg-card p-3 transition-shadow duration-700 ${active ? 'slide-bob' : ''}`}
    >
      <CardCover project={project} className="aspect-[16/10] rounded-[24px]" />

      <div className="flex items-center justify-between gap-3 px-3 pb-2">
        <div className={`flex min-w-0 flex-col gap-1 transition duration-700 ${active ? 'translate-y-0 opacity-100 delay-200' : 'translate-y-2 opacity-0'}`}>
          <h3 className="truncate text-xl font-semibold">{project.title}</h3>
          <span className="flex items-center gap-2 text-sm text-mut">
            <i className="size-2 shrink-0 rounded-full" style={{ background: project.color }} />
            {t.work.categories[project.category]}
          </span>
        </div>

        {project.building ? (
          <span className="shrink-0 rounded-full bg-tint px-4 py-1.5 text-sm font-semibold text-soft">{t.work.soon}</span>
        ) : (
          <Link
            to={`/work/${project.slug}`}
            aria-label={`${t.work.details}: ${project.title}`}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-tint transition duration-300 after:absolute after:inset-0 after:rounded-[32px] group-hover:bg-pink group-hover:text-white"
          >
            <Arrow size={20} className="transition duration-300 ltr:group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
          </Link>
        )}
      </div>
    </article>
  )
}

export default SlideCard
