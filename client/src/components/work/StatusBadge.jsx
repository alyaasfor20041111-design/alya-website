import { useLanguage } from '../../i18n/language'

function StatusBadge({ project, className = '' }) {
  const { t } = useLanguage()
  if (!project.inProgress) return null

  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-3.5 py-1 text-sm font-bold text-orange-ink ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
      </span>
      {t.work.inProgress}
    </span>
  )
}

export default StatusBadge
