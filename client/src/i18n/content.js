import { useLanguage } from './language'
import { projects } from '../data/projects'
import { articles } from '../data/articles'

const localize = (items, texts) => items.map((item) => ({ ...item, ...texts[item.slug] }))

export function useProjects() {
  const { t } = useLanguage()
  return localize(projects, t.projects)
}

export function useArticles() {
  const { t } = useLanguage()
  return localize(articles, t.articles.items)
}
