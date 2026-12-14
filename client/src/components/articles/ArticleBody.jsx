function Inline({ text }) {
  return text.split('`').map((part, i) =>
    i % 2 ? (
      <code key={i} dir="ltr" className="rounded-md bg-tint px-1.5 py-0.5 font-mono text-[0.9em] text-pink-ink">
        {part}
      </code>
    ) : (
      part
    ),
  )
}

function Block({ block }) {
  if (typeof block === 'string') {
    return (
      <p data-reveal>
        <Inline text={block} />
      </p>
    )
  }
  if (block.h) {
    return (
      <h2 data-reveal className="pt-4 text-2xl font-semibold text-ink md:text-[28px]">
        <Inline text={block.h} />
      </h2>
    )
  }
  if (block.code) {
    return (
      <pre data-reveal dir="ltr" className="overflow-x-auto rounded-3xl bg-navy p-5 text-start font-mono text-[15px] leading-relaxed text-cream shadow-float dark:ring-1 dark:ring-line">
        <code>{block.code}</code>
      </pre>
    )
  }
  if (block.note) {
    return (
      <p data-reveal className="rounded-3xl border-s-4 border-pink bg-sun-soft px-6 py-5 font-medium text-ink">
        <Inline text={block.note} />
      </p>
    )
  }
  return (
    <ul data-reveal-group className="flex flex-col gap-3">
      {block.list.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-pink" />
          <span>
            <Inline text={item} />
          </span>
        </li>
      ))}
    </ul>
  )
}

function ArticleBody({ body }) {
  return (
    <div className="flex flex-col gap-6 text-lg leading-[1.9] text-mut">
      {body.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  )
}

export default ArticleBody
