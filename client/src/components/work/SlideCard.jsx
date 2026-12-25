import CardCover from './CardCover'
import ProjectLinks from './ProjectLinks'
import StatusBadge from './StatusBadge'
import { useLanguage } from '../../i18n/language'

function SlideCard({ project, heading: Heading = 'h3' }) {
  const { t } = useLanguage()

  return (
    <article className="flex h-full flex-col gap-5 rounded-[32px] border border-line bg-card p-3 transition duration-500 hover:-translate-y-1 hover:border-pink/40">
      <CardCover project={project} className="aspect-[16/10] rounded-[24px]" />

      <div className="flex grow flex-col gap-3 px-3 pb-3">
        <div className="flex items-center justify-between gap-3">
          <StatusBadge project={project} />
          {project.year && (
            <span dir="ltr" className="font-mono text-sm text-soft">
              {project.year}
            </span>
          )}
        </div>
        <Heading className="text-2xl font-semibold">{project.title}</Heading>
        <p className="line-clamp-2 text-base text-mut">{project.summary}</p>
        <span className="flex items-center gap-2 text-sm text-soft">
          <i className="size-2 shrink-0 rounded-full" style={{ background: project.color }} />
          {t.work.categories[project.category]}
        </span>

        <div className="mt-auto border-t border-line pt-4 text-base">
          {project.building ? <span className="font-semibold text-soft">{t.work.soon}</span> : <ProjectLinks project={project} details />}
        </div>
      </div>
    </article>
  )
}

export default SlideCard
