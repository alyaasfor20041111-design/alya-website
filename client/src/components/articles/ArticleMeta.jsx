import { useLanguage } from '../../i18n/language'
import { topicColors } from './topicColors'

function ArticleMeta({ article, className = '' }) {
  const { t } = useLanguage()

  return (
    <span className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-soft ${className}`}>
      <span className="flex items-center gap-1.5 font-semibold text-mut">
        <i className={`h-2 w-2 rounded-full ${topicColors[article.topic].dot}`} />
        {t.articles.topics[article.topic]}
      </span>
      <i className="h-1 w-1 rounded-full bg-line" />
      {t.articles.readTime(article.minutes)}
    </span>
  )
}

export default ArticleMeta
