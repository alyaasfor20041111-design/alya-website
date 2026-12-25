import { useLanguage } from '../../i18n/language'

const tones = {
  done: 'border-leaf/40 bg-leaf/10 text-leaf',
  active: 'border-orange/40 bg-orange/10 text-orange',
}

function StatusBadge({ project, className = '' }) {
  const { t } = useLanguage()
  const active = project.inProgress || project.building
  const label = project.building ? t.work.building : project.inProgress ? t.work.inProgress : t.work.done

  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-sm font-bold ${tones[active ? 'active' : 'done']} ${className}`}>
      <span className="relative flex size-2">
        {active && <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60 motion-reduce:animate-none" />}
        <span className="relative inline-flex size-2 rounded-full bg-current" />
      </span>
      {label}
    </span>
  )
}

export default StatusBadge
