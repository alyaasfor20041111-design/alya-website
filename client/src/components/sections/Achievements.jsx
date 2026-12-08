import SectionTitle from '../ui/SectionTitle'
import { IconTrophy } from '@tabler/icons-react'

const details = [
  { label: 'النوع', value: 'مسابقة برمجة' },
  { label: 'الدور', value: 'مشاركة' },
  { label: 'التاريخ', value: '2026' },
]

const highlights = [
  { value: '+25', title: 'درس بايثون منشور', text: 'سلسلة يومية بالعربي على Alya Loading، من الصفر.', color: 'var(--color-orange)' },
  { value: '01', title: 'أول موقع لزبون حقيقي', text: 'موقع سوق الهال لتجارة عائلتي.', color: 'var(--color-leaf)' },
  { value: '4', title: 'جولات «تحدي بايثون»', text: 'اختبارات تفاعلية جابت أعلى تفاعل على الصفحة.', color: 'var(--color-pink)' },
  { value: 'AI', title: 'سلسلة «شو يعني؟»', text: 'مصطلحات هندسة الذكاء الاصطناعي ببساطة.', color: 'var(--color-sky)' },
]

function Achievements() {
  return (
    <section id="awards" className="border-y border-line bg-alt">
      <div className="wrap flex flex-col gap-14 py-28 md:py-[140px]">
        <SectionTitle number="02" label="ACHIEVEMENTS" title="الإنجازات" note="خطوات صغيرة… بس كل وحدة إلها قيمة." />

        <article className="relative flex flex-wrap items-center gap-12 overflow-hidden rounded-[40px] bg-navy p-8 text-cream shadow-deep md:p-[60px] dark:bg-[#0E1628] dark:ring-1 dark:ring-line">
          <span aria-hidden="true" dir="ltr" className="absolute -bottom-[70px] -left-2.5 font-ruqaa text-[300px] leading-none text-pink/10">
            2026
          </span>

          <span className="relative grid h-[150px] w-[150px] flex-none -rotate-4 place-items-center rounded-[40px] bg-sun text-[#16223A] shadow-[0_24px_50px_rgb(255_227_110/0.35)]">
            <IconTrophy size={78} stroke={1.5} />
          </span>

          <div className="relative flex min-w-0 flex-[1_1_420px] flex-col gap-3.5">
            <span dir="ltr" className="text-right font-mono text-[13px] tracking-[4px] text-pink">
              COMPETITION · 2026
            </span>
            <h3 className="font-ruqaa text-5xl leading-[1.2] font-bold md:text-[62px]">شاركت بمسابقة برمجية</h3>
            <p className="max-w-[600px] text-[19px] text-[#C9CFDA]">
              أول مشاركة إلي بمسابقة برمجة: حل مسائل تحت ضغط الوقت، وتجربة علّمتني كيف أفكّر بسرعة وأكتب كود صح من أول مرة.
            </p>
          </div>

          <dl className="relative flex flex-[1_1_280px] flex-col border-b border-cream/20 text-base">
            {details.map((d) => (
              <div key={d.label} className="flex justify-between gap-4 border-t border-cream/20 py-3.5">
                <dt className="text-[#C9CFDA]">{d.label}</dt>
                <dd className="font-semibold">{d.value}</dd>
              </div>
            ))}
          </dl>
        </article>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <article key={h.title} className="card-glow flex flex-col gap-2.5 rounded-[30px] p-[34px]" style={{ borderTop: `4px solid ${h.color}` }}>
              <span className="font-mono text-[46px] leading-none" style={{ color: h.color }}>
                {h.value}
              </span>
              <b className="text-[21px] font-semibold">{h.title}</b>
              <span className="text-base text-mut">{h.text}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
