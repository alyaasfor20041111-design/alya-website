import { useLanguage } from './language'
import { projects } from '../data/projects'
import { articles } from '../data/articles'
import { readTime } from '../utils/readTime'
import { twoDigits } from '../utils/format'
import ar from './articles/ar'
import en from './articles/en'
import tr from './articles/tr'

const bodies = { ar, en, tr }

const localize = (items, texts) => items.map((item) => ({ ...item, ...texts[item.slug] }))

export const visibleProjects = projects.filter((p) => !p.hidden).map((p, i) => ({ ...p, number: twoDigits(i + 1) }))

export function useProjects() {
  const { t } = useLanguage()
  return localize(visibleProjects, t.projects)
}

export function useArticles() {
  const { lang, t } = useLanguage()
  return localize(articles, t.articles.items).map((article, i) => {
    const body = bodies[lang][article.slug]
    return { ...article, number: i + 1, body, minutes: readTime(body) }
  })
}
