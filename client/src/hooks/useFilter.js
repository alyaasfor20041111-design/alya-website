import { useSearchParams } from 'react-router-dom'

export const ALL = 'all'

export function useFilter(items, field, ids, labels, allLabel) {
  const [params, setParams] = useSearchParams()

  const tabs = [ALL, ...ids]
    .map((id) => ({
      id,
      label: id === ALL ? allLabel : labels[id],
      count: id === ALL ? items.length : items.filter((item) => item[field] === id).length,
    }))
    .filter((tab) => tab.count)
  const active = tabs.some((tab) => tab.id === params.get('tab')) ? params.get('tab') : ALL
  const visible = active === ALL ? items : items.filter((item) => item[field] === active)
  const select = (id) => setParams(id === ALL ? {} : { tab: id }, { replace: true })

  return { tabs, active, visible, select }
}
