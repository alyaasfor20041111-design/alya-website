const words = ['واجهات', 'تصميم', 'React', 'بايثون', 'ذكاء اصطناعي', 'مقالات', 'محتوى']
const tags = ['ALYA LOADING', 'SOFTWARE ENGINEER', 'CLASS OF 2027', 'CODE · DESIGN · CONTENT']

function Tape({ items, separator, className, reverse }) {
  const loop = [...items, ...items, ...items, ...items]

  return (
    <div dir="ltr" className={`absolute -right-10 -left-10 overflow-hidden whitespace-nowrap ${className}`}>
      <div className={`marquee flex w-max items-center ${reverse ? '[animation-direction:reverse]' : ''}`}>
        {loop.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6 md:px-8">{item}</span>
            {separator}
          </span>
        ))}
      </div>
    </div>
  )
}

function TapeBand() {
  return (
    <div aria-hidden="true" className="relative h-[220px] overflow-hidden md:h-[260px]">
      <Tape
        items={words}
        separator={<span className="text-xl text-sun">✦</span>}
        className="top-10 z-10 -rotate-2 border-y-2 border-y-pink-light bg-pink py-3 font-ruqaa text-[30px] leading-[1.3] text-white shadow-float md:text-[38px]"
      />
      <Tape
        items={tags}
        reverse
        separator={<i className="h-2 w-2 rounded-full bg-pink" />}
        className="top-[132px] rotate-[1.6deg] bg-sun py-3.5 font-mono text-base tracking-[3px] text-[#16223A] md:top-[166px] md:text-lg"
      />
    </div>
  )
}

export default TapeBand
