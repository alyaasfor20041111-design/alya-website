import { Link } from 'react-router-dom'
import ArticleMeta from './ArticleMeta'
import { topicColors } from './topicColors'
import { useLanguage } from '../../i18n/language'
import { twoDigits } from '../../utils/format'

function ArticleRow({ article, heading: Heading = 'h3' }) {
  const { t } = useLanguage()

  return (
    <Link to={`/articles/${article.slug}`} data-tilt className="card-glow lift group flex h-full items-center gap-5 rounded-[26px] px-5 py-6 sm:px-7">
      <span dir="ltr" className={`flex-none font-mono text-[34px] leading-none ${topicColors[article.topic].text}`}>
        {twoDigits(article.number)}
      </span>
      <div className="flex min-w-0 grow flex-col gap-1.5">
        <ArticleMeta article={article} />
        <Heading className="text-xl leading-[1.45] font-semibold transition-colors group-hover:text-pink">{article.title}</Heading>
        <p className="text-[15px] leading-relaxed text-mut">{article.excerpt}</p>
      </div>
      <span aria-hidden="true" className="hidden size-11 flex-none place-items-center rounded-full border border-line transition group-hover:border-pink group-hover:bg-pink group-hover:text-white sm:grid">
        {t.ui.next}
      </span>
    </Link>
  )
}

export default ArticleRow
