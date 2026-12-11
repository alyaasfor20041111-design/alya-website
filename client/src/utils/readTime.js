const WORDS_PER_MINUTE = 200

const textOf = (block) => (typeof block === 'string' ? block : (block.h ?? block.note ?? block.code ?? block.list.join(' ')))

export function readTime(body) {
  const words = body.map(textOf).join(' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}
