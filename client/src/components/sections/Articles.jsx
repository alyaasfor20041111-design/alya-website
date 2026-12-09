import SectionTitle from '../ui/SectionTitle'
import { useArticles } from '../../i18n/content'
import { useLanguage } from '../../i18n/language'
import { twoDigits } from '../../utils/format'

const numberColors = ['text-leaf', 'text-orange', 'text-sky']

function FeaturedArticle({ article }) {
  const { t } = useLanguage()

  return (
    <article data-tilt className="card-glow flex min-w-0 flex-[1_1_520px] flex-col overflow-hidden rounded-[36px] shadow-deep">
      <div className="relative flex h-[300px] flex-col items-center justify-center gap-1 bg-sun bg-[linear-gradient(rgb(27_39_64/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(27_39_64/0.08)_1px,transparent_1px)] bg-[size:28px_28px] text-navy">
        <span dir="ltr" className="font-mono text-[13px] tracking-[4px]">
          DAY 01 → 25
        </span>
        <span className="font-ruqaa text-6xl leading-[1.1] font-bold md:text-[84px]">{t.articles.cover}</span>
        <span dir="ltr" className="font-hand text-[34px] leading-none">
          learning in public
        </span>
        <span className="absolute start-5 top-5 rounded-full bg-pink px-3.5 py-1 text-sm font-semibold text-white">{t.articles.featured}</span>
      </div>
      <div className="flex grow flex-col gap-3 p-9">
        <span className="text-sm text-soft">{t.articles.readTime(article.minutes)}</span>
        <h3 className="text-[28px] leading-[1.35] font-semibold md:text-[34px]">{article.title}</h3>
        <p className="text-[17px] text-mut">{article.excerpt}</p>
        <a href={`/articles/${article.slug}`} className="mt-auto self-start border-b-2 border-pink pb-0.5 font-bold hover:text-pink">
          {t.articles.read}
        </a>
      </div>
    </article>
  )
}

function ArticleRow({ article, index }) {
  const { t } = useLanguage()

  return (
    <a href={`/articles/${article.slug}`} className="card-glow lift group flex items-center gap-5 rounded-[26px] px-[26px] py-6">
      <span className={`flex-none font-mono text-[34px] leading-none ${numberColors[index % 3]}`}>{twoDigits(index + 1)}</span>
      <div className="flex min-w-0 grow flex-col gap-1">
        <span className="text-[13px] text-soft">{t.articles.readTime(article.minutes)}</span>
        <h3 className="text-xl leading-[1.45] font-semibold group-hover:text-pink">{article.title}</h3>
        <p className="text-[15px] text-mut">{article.excerpt}</p>
      </div>
      <span aria-hidden="true" className="grid h-11 w-11 flex-none place-items-center rounded-full border border-line transition group-hover:border-pink group-hover:text-pink">
        {t.ui.next}
      </span>
    </a>
  )
}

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
          <FeaturedArticle article={featured} />
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
            {latest.map((a, i) => (
              <ArticleRow key={a.slug} article={a} index={i} />
            ))}
            <a href="/articles" className="rounded-3xl border border-dashed border-line p-[18px] text-center font-semibold text-mut transition hover:border-pink hover:text-pink">
              {t.articles.all}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Articles
