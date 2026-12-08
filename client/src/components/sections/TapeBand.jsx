const words = ['واجهات', 'تصميم', 'React', 'بايثون', 'ذكاء اصطناعي', 'مقالات', 'محتوى', 'واجهات']
const tags = ['ALYA LOADING', 'SOFTWARE ENGINEER', 'CLASS OF 2027', 'CODE · DESIGN · CONTENT', 'ALYA LOADING', 'SOFTWARE ENGINEER']

function TapeBand() {
  return (
    <div aria-hidden="true" className="relative h-[230px] overflow-hidden">
      <div className="absolute top-[70px] -right-10 -left-10 z-10 flex -rotate-3 justify-center gap-8 bg-pink py-4 font-ruqaa text-[32px] leading-[1.2] whitespace-nowrap text-white shadow-[0_20px_50px_var(--shadow)] md:text-[40px]">
        {words.map((w, i) => (
          <span key={i} className="flex gap-8">
            {i > 0 && <span>✦</span>}
            <span dir={w === 'React' ? 'ltr' : undefined}>{w}</span>
          </span>
        ))}
      </div>
      <div className="absolute top-20 -right-10 -left-10 flex rotate-[2.5deg] justify-center gap-7 bg-sun py-3 font-mono text-lg tracking-[4px] whitespace-nowrap text-[#16223A]">
        {tags.map((t, i) => (
          <span key={i} className="flex gap-7">
            {i > 0 && <span>●</span>}
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export default TapeBand
