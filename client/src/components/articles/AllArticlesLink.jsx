import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/language'

function AllArticlesLink() {
  const { t } = useLanguage()

  return (
    <Link to="/articles" className="group self-center rounded-full border border-navy p-1.5 dark:border-cream-soft">
      <span className="flex items-center gap-3.5 rounded-full bg-navy px-8 py-3.5 text-lg font-semibold text-cream transition group-hover:bg-night md:text-xl">
        {t.articles.pageTitle}
        <span className="text-sun">{t.ui.next}</span>
      </span>
    </Link>
  )
}

export default AllArticlesLink
