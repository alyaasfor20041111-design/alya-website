import FeaturedArticle from '../components/articles/FeaturedArticle'
import ArticleRow from '../components/articles/ArticleRow'
import FilterTabs from '../components/ui/FilterTabs'
import SectionTitle from '../components/ui/SectionTitle'
import { topics } from '../data/articles'
import { useFilter } from '../hooks/useFilter'
import { useArticles } from '../i18n/content'
import { useLanguage } from '../i18n/language'

function ArticlesPage() {
  const { t } = useLanguage()
  const { tabs, active, visible, select } = useFilter(useArticles(), 'topic', topics, t.articles.topics, t.articles.allTopics)
  const featured = visible.find((a) => a.featured)
  const rest = visible.filter((a) => a !== featured)

  return (
    <section className="wrap flex flex-col gap-14 py-20 md:py-28">
      <title>{`${t.articles.pageTitle} — ${t.meta.suffix}`}</title>
      <SectionTitle as="h1" number="04" label="ALL ARTICLES" title={t.articles.pageTitle} note={t.articles.pageNote} />
      <FilterTabs label={t.articles.tabsLabel} tabs={tabs} active={active} onSelect={select} />

      <div key={active} role="tabpanel" className={`grid items-start gap-6 ${featured ? 'lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]' : ''}`}>
        {featured && <FeaturedArticle article={featured} heading="h2" className="lg:sticky lg:top-28" />}
        <ul aria-label={t.articles.listLabel} data-reveal-group className={`grid gap-4 ${featured ? '' : 'lg:grid-cols-2'}`}>
          {rest.map((a) => (
            <li key={a.slug}>
              <ArticleRow article={a} heading="h2" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ArticlesPage
