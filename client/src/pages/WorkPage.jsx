import { useSearchParams } from 'react-router-dom'
import SectionTitle from '../components/ui/SectionTitle'
import ProjectCard from '../components/work/ProjectCard'
import { categories } from '../data/projects'
import { useProjects } from '../i18n/content'
import { useLanguage } from '../i18n/language'

const ALL = 'all'

function WorkPage() {
  const [params, setParams] = useSearchParams()
  const { t } = useLanguage()
  const projects = useProjects()

  const tabs = [ALL, ...categories]
    .map((id) => ({ id, label: id === ALL ? t.work.all : t.work.categories[id], count: id === ALL ? projects.length : projects.filter((p) => p.category === id).length }))
    .filter((tab) => tab.count)
  const active = tabs.some((tab) => tab.id === params.get('tab')) ? params.get('tab') : ALL
  const visible = active === ALL ? projects : projects.filter((p) => p.category === active)

  const select = (id) => setParams(id === ALL ? {} : { tab: id }, { replace: true })

  return (
    <section className="wrap flex flex-col gap-14 py-20 md:py-28">
      <title>{`${t.work.pageTitle} — ${t.meta.suffix}`}</title>
      <SectionTitle as="h1" number="03" label="ALL WORK" title={t.work.pageTitle} note={t.work.pageNote} />

      <div role="tablist" aria-label={t.work.tabsLabel} className="flex [scrollbar-width:none] max-w-full gap-1 self-start overflow-x-auto rounded-full border border-line bg-tint p-1.5 text-[15px] font-medium">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => select(tab.id)}
            className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-5 py-2 transition ${active === tab.id ? 'bg-ink text-bg' : 'hover:text-pink'}`}
          >
            {tab.label}
            <span className="font-mono text-xs opacity-60">{tab.count}</span>
          </button>
        ))}
      </div>

      <div key={active} role="tabpanel" data-reveal-group className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  )
}

export default WorkPage
