import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/language'
import { twoDigits } from '../../utils/format'

const numberColors = ['text-leaf', 'text-orange', 'text-sky']

function ArticleRow({ article }) {
  const { t } = useLanguage()

  return (
    <Link to={`/articles/${article.slug}`} className="card-glow lift group flex items-center gap-5 rounded-[26px] px-5 py-6 sm:px-[26px]">
      <span className={`flex-none font-mono text-[34px] leading-none ${numberColors[article.number % numberColors.length]}`}>{twoDigits(article.number)}</span>
      <div className="flex min-w-0 grow flex-col gap-1">
        <span className="text-[13px] text-soft">{t.articles.readTime(article.minutes)}</span>
        <h3 className="text-xl leading-[1.45] font-semibold group-hover:text-pink">{article.title}</h3>
        <p className="text-[15px] text-mut">{article.excerpt}</p>
      </div>
      <span aria-hidden="true" className="hidden h-11 w-11 flex-none place-items-center rounded-full border border-line transition group-hover:border-pink group-hover:text-pink sm:grid">
        {t.ui.next}
      </span>
    </Link>
  )
}

export default ArticleRow
