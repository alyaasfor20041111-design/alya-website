const factStyles = [
  { key: 'problem', color: 'text-pink-ink' },
  { key: 'solution', color: 'text-orange-ink' },
  { key: 'audience', color: 'text-leaf-ink' },
]

export const projectFacts = (project, labels) => factStyles.map(({ key, color }) => ({ label: labels[key], value: project[key], color })).filter((f) => f.value)
