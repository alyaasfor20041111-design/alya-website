import SectionTitle from '../ui/SectionTitle'
import FeaturedArticle from '../articles/FeaturedArticle'
import ArticleRow from '../articles/ArticleRow'
import AllArticlesLink from '../articles/AllArticlesLink'
import { useArticles } from '../../i18n/content'
import { useLanguage } from '../../i18n/language'

function Articles() {
  const { t } = useLanguage()
  const articles = useArticles()
  const featured = articles.find((a) => a.featured)
  const latest = articles.filter((a) => !a.featured).slice(0, 3)

  return (
    <section id="articles" className="border-y border-line bg-alt">
      <div className="wrap flex flex-col gap-14 py-28 md:py-[140px]">
        <SectionTitle number="04" label="ARTICLES" title={t.articles.title} note={t.articles.note} />

        <div data-reveal-group className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <FeaturedArticle article={featured} />
          <ul className="grid gap-4 lg:grid-rows-3">
            {latest.map((a) => (
              <li key={a.slug}>
                <ArticleRow article={a} />
              </li>
            ))}
          </ul>
        </div>

        <AllArticlesLink />
      </div>
    </section>
  )
}

export default Articles
