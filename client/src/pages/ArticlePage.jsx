import { Link, Navigate, useParams } from 'react-router-dom'
import ArticleBody from '../components/articles/ArticleBody'
import ArticleRow from '../components/articles/ArticleRow'
import ArticleMeta from '../components/articles/ArticleMeta'
import { topicColors } from '../components/articles/topicColors'
import ReadingProgress from '../components/articles/ReadingProgress'
import { useArticles } from '../i18n/content'
import { useLanguage } from '../i18n/language'
import { twoDigits } from '../utils/format'

function ArticlePage() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const articles = useArticles()
  const index = articles.findIndex((a) => a.slug === slug)
  if (index === -1) return <Navigate to="/articles" replace />

  const article = articles[index]
  const more = [1, 2].map((step) => articles[(index + step) % articles.length])

  return (
    <article key={article.slug} className="wrap flex max-w-[820px] flex-col gap-12 py-16 md:py-24">
      <title>{`${article.title} — ${t.meta.suffix}`}</title>
      <ReadingProgress />
      <Link to="/articles" className="inline-flex min-h-11 items-center self-start font-semibold text-mut hover:text-pink">
        {t.articles.back}
      </Link>

      <header data-stage className="flex flex-col gap-5 border-b border-line pb-10">
        <div data-cue="rise" className="flex flex-wrap items-center gap-3">
          <span dir="ltr" className={`font-mono text-sm ${topicColors[article.topic].ink}`}>
            {twoDigits(article.number)}
          </span>
          <i className="h-px w-8 bg-line" />
          <ArticleMeta article={article} />
          {article.featured && <span className="rounded-full bg-pink-deep px-3 py-0.5 text-sm font-semibold text-white">{t.articles.featured}</span>}
        </div>
        <h1 data-cue="title" style={{ '--cue-delay': '150ms' }} className="font-ruqaa text-4xl leading-[1.3] font-bold md:text-6xl ltr:leading-[1.15]">
          {article.title}
          <span className="text-pink">.</span>
        </h1>
        <p data-cue="rise" style={{ '--cue-delay': '320ms' }} className="text-xl leading-relaxed text-mut">
          {article.excerpt}
        </p>
      </header>

      <ArticleBody body={article.body} />

      <section className="flex flex-col gap-5 border-t border-line pt-10">
        <h2 data-reveal className="text-2xl font-semibold">
          {t.articles.more}
        </h2>
        <div data-reveal-group className="flex flex-col gap-5">
          {more.map((a) => (
            <ArticleRow key={a.slug} article={a} />
          ))}
        </div>
      </section>
    </article>
  )
}

export default ArticlePage
