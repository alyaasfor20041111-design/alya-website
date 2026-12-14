export function SectionLabel({ number, label, tone = 'text-pink-ink' }) {
  return (
    <span data-reveal dir="ltr" className={`flex items-center gap-3 font-mono rtl:justify-end text-[13px] tracking-[4px] ${tone}`}>
      <span>{number}</span>
      <i className="h-px w-10 bg-current" />
      <span>{label}</span>
    </span>
  )
}

function SectionTitle({ as: Heading = 'h2', number, label, title, note }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-7">
      <div className="relative flex min-w-0 flex-col gap-3">
        <span aria-hidden="true" className="drift pointer-events-none absolute -top-[70px] -start-3.5 font-mono text-[150px] leading-none font-medium text-transparent [-webkit-text-stroke:1px_var(--line)] md:text-[210px]">
          {number}
        </span>
        <SectionLabel number={number} label={label} />
        <Heading data-reveal="title" style={{ '--reveal-delay': '120ms' }} className="relative font-ruqaa text-6xl leading-[1.05] font-bold md:text-8xl ltr:text-[2.75rem] ltr:sm:text-5xl ltr:md:text-7xl">
          {title}
          <span className="text-pink">.</span>
        </Heading>
      </div>
      {note && (
        <p data-reveal dir="auto" style={{ '--reveal-delay': '260ms' }} className="max-w-[430px] text-[19px] font-light text-mut">
          {note}
        </p>
      )}
    </div>
  )
}

export default SectionTitle
