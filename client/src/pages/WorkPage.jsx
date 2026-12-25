import SectionTitle from '../components/ui/SectionTitle'
import FilterTabs from '../components/ui/FilterTabs'
import ProjectCard from '../components/work/ProjectCard'
import { categories } from '../data/projects'
import { useFilter } from '../hooks/useFilter'
import { useProjects } from '../i18n/content'
import { useLanguage } from '../i18n/language'

function WorkPage() {
  const { t } = useLanguage()
  const { tabs, active, visible, select } = useFilter(useProjects(), 'category', categories, t.work.categories, t.work.all)

  return (
    <section className="wrap flex flex-col gap-14 py-20 md:py-28">
      <title>{`${t.work.pageTitle} — ${t.meta.suffix}`}</title>
      <SectionTitle as="h1" number="03" label="ALL WORK" title={t.work.pageTitle} note={t.work.pageNote} />
      <FilterTabs label={t.work.tabsLabel} tabs={tabs} active={active} onSelect={select} />

      <div key={active} role="tabpanel" data-reveal-group className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8 md:[&>*:last-child:nth-child(odd)]:col-span-2 md:[&>*:last-child:nth-child(odd)]:mx-auto md:[&>*:last-child:nth-child(odd)]:w-[calc(50%-0.75rem)] lg:[&>*:last-child:nth-child(odd)]:w-[calc(50%-1rem)]">
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} heading="h2" />
        ))}
      </div>
    </section>
  )
}

export default WorkPage
