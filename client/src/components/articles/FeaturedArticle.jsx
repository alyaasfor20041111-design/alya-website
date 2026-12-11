import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/language'

function FeaturedArticle({ article, className = '' }) {
  const { t } = useLanguage()

  return (
    <article data-tilt className={`card-glow flex min-w-0 flex-col overflow-hidden rounded-[36px] shadow-deep ${className}`}>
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
      <div className="flex grow flex-col gap-3 p-7 md:p-9">
        <span className="text-sm text-soft">{t.articles.readTime(article.minutes)}</span>
        <h3 className="text-[26px] leading-[1.35] font-semibold md:text-[34px]">{article.title}</h3>
        <p className="text-[17px] text-mut">{article.excerpt}</p>
        <Link to={`/articles/${article.slug}`} className="mt-auto self-start border-b-2 border-pink py-1 font-bold hover:text-pink">
          {t.articles.read}
        </Link>
      </div>
    </article>
  )
}

export default FeaturedArticle
