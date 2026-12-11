import FeaturedArticle from '../components/articles/FeaturedArticle'
import ArticleRow from '../components/articles/ArticleRow'
import SectionTitle from '../components/ui/SectionTitle'
import { useArticles } from '../i18n/content'
import { useLanguage } from '../i18n/language'

function ArticlesPage() {
  const { t } = useLanguage()
  const articles = useArticles()
  const featured = articles.find((a) => a.featured)

  return (
    <section className="wrap flex flex-col gap-14 py-20 md:py-28">
      <title>{`${t.articles.pageTitle} — ${t.meta.suffix}`}</title>
      <SectionTitle as="h1" number="04" label="ALL ARTICLES" title={t.articles.pageTitle} note={t.articles.pageNote} />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <FeaturedArticle article={featured} className="lg:sticky lg:top-28" />
        <ul aria-label={t.articles.listLabel} data-reveal-group className="flex flex-col gap-4">
          {articles
            .filter((a) => a !== featured)
            .map((a) => (
              <li key={a.slug}>
                <ArticleRow article={a} />
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}

export default ArticlesPage
