import { Link } from 'react-router-dom'
import SectionTitle from '../ui/SectionTitle'
import FeaturedArticle from '../articles/FeaturedArticle'
import ArticleRow from '../articles/ArticleRow'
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

        <div data-reveal-group className="flex flex-wrap items-stretch gap-6">
          <FeaturedArticle article={featured} className="flex-[1_1_520px]" />
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
            {latest.map((a) => (
              <ArticleRow key={a.slug} article={a} />
            ))}
            <Link to="/articles" className="rounded-3xl border border-dashed border-line p-[18px] text-center font-semibold text-mut transition hover:border-pink hover:text-pink">
              {t.articles.all}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Articles
