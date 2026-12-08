import SectionTitle from '../ui/SectionTitle'
import { twoDigits } from '../../utils/format'

const steps = [
  { title: 'بفهم', text: 'بسمع المشكلة من صاحبها، وبحدد شو لازم ينبني بالضبط.', color: 'var(--color-pink)' },
  { title: 'بصمّم', text: 'بخطط الشاشات والهوية قبل أي سطر كود.', color: 'var(--color-orange)' },
  { title: 'ببني', text: 'مكوّنات نظيفة ومتجاوبة مع كل الشاشات.', color: 'var(--color-leaf)' },
  { title: 'بختبر وبنشر', text: 'بجرّب مع مستخدمين حقيقيين، وبحسّن، وبنشر برابط.', color: 'var(--color-sky)' },
]

function Process() {
  return (
    <section className="wrap flex flex-col gap-14 pb-28 md:pb-[140px]">
      <SectionTitle number="06" label="PROCESS" title="كيف بشتغل" note="من أول سؤال لآخر رابط — بأربع خطوات واضحة." />
      <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} className="card-glow flex flex-col gap-3 rounded-[30px] p-[34px]">
            <span className="font-mono text-[68px] leading-none text-transparent" style={{ WebkitTextStroke: `2px ${step.color}` }}>
              {twoDigits(i + 1)}
            </span>
            <b className="text-2xl font-semibold">{step.title}</b>
            <span className="text-base text-mut">{step.text}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Process
