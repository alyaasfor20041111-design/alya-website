const factStyles = [
  { key: 'problem', color: 'text-pink' },
  { key: 'solution', color: 'text-orange' },
  { key: 'audience', color: 'text-leaf' },
]

export const projectFacts = (project, labels) => factStyles.map(({ key, color }) => ({ label: labels[key], value: project[key], color })).filter((f) => f.value)
