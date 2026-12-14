import { Link } from 'react-router-dom'
import ArticleMeta from './ArticleMeta'
import { useLanguage } from '../../i18n/language'

function FeaturedArticle({ article, className = '', heading: Heading = 'h3' }) {
  const { t } = useLanguage()

  return (
    <Link to={`/articles/${article.slug}`} data-tilt className={`card-glow group flex min-w-0 flex-col overflow-hidden rounded-[36px] shadow-deep ${className}`}>
      <span className="relative flex h-[260px] flex-col items-center justify-center gap-2 bg-sun bg-[linear-gradient(rgb(27_39_64/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(27_39_64/0.08)_1px,transparent_1px)] bg-[size:28px_28px] px-6 text-center text-navy md:h-[300px]">
        <span className="absolute start-5 top-5 rounded-full bg-pink-deep px-3.5 py-1 text-sm font-semibold text-white">{t.articles.featured}</span>
        <span dir="ltr" className="font-mono text-xs tracking-[4px] md:text-[13px]">
          DAY 01 → 25
        </span>
        <span className="font-ruqaa text-[52px] leading-[1.15] font-bold whitespace-nowrap transition-transform duration-500 group-hover:scale-105 md:text-[76px] ltr:text-[40px] ltr:md:text-[60px]">
          {t.articles.cover}
        </span>
        <span dir="ltr" className="font-hand text-[28px] leading-none md:text-[34px]">
          learning in public
        </span>
      </span>
      <div className="flex grow flex-col gap-3 p-7 md:p-9">
        <ArticleMeta article={article} />
        <Heading className="text-[26px] leading-[1.35] font-semibold md:text-[32px]">{article.title}</Heading>
        <p className="text-[17px] leading-relaxed text-mut">{article.excerpt}</p>
        <span className="mt-auto self-start border-b-2 border-pink py-1 font-bold transition-colors group-hover:text-pink">{t.articles.read}</span>
      </div>
    </Link>
  )
}

export default FeaturedArticle
