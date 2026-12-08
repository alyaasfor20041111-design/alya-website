import SectionTitle from '../ui/SectionTitle'

const stops = [
  { when: 'البداية', title: 'بداية هندسة البرمجيات', text: 'أول خطوة بعالم البرمجة.', color: 'var(--color-sky)' },
  { when: 'بعدها', title: 'الواجهات و React', text: 'أول مشاريع حقيقية على الويب.', color: 'var(--color-orange)' },
  { when: '2026', title: 'Alya Loading ومسابقة برمجية', text: 'محتوى يومي بالعربي، وأول مشاركة بمسابقة.', color: 'var(--color-pink)' },
  { when: '2027', title: 'هندسة الذكاء الاصطناعي', text: 'الخطوة الجاية… still loading.', color: 'var(--color-leaf)' },
]

function Journey() {
  return (
    <section id="journey" className="border-y border-line bg-alt">
      <div className="wrap flex flex-col gap-[70px] py-28 md:py-[140px]">
        <SectionTitle number="07" label="JOURNEY" title="الرحلة لهلأ" note="كل محطة علّمتني شي — والجاية أحلى." />
        <ol className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {stops.map((stop) => (
            <li key={stop.title} className="relative flex flex-col gap-1.5 border-t-2 border-line pt-[30px] pl-6">
              <i
                className="absolute -top-3 right-0 h-[22px] w-[22px] rounded-full"
                style={{ background: stop.color, boxShadow: `0 0 0 6px color-mix(in srgb, ${stop.color} 18%, transparent)` }}
              />
              <span className="text-[15px] font-medium" style={{ color: stop.color }}>
                {stop.when}
              </span>
              <b className="text-[22px] font-semibold">{stop.title}</b>
              <span className="text-base text-soft">{stop.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Journey
