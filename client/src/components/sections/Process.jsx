import SectionTitle from '../ui/SectionTitle'
import { twoDigits } from '../../utils/format'
import { useLanguage } from '../../i18n/language'

const colors = ['var(--color-pink)', 'var(--color-orange)', 'var(--color-leaf)', 'var(--color-sky)']

function Process() {
  const { t } = useLanguage()

  return (
    <section className="wrap flex flex-col gap-14 pb-28 md:pb-[140px]">
      <SectionTitle number="06" label="PROCESS" title={t.process.title} note={t.process.note} />
      <ol data-reveal-group className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {t.process.steps.map((step, i) => (
          <li key={step.title} data-tilt className="card-glow flex flex-col gap-3 rounded-[30px] p-[34px]">
            <span className="font-mono text-[68px] leading-none text-transparent" style={{ WebkitTextStroke: `2px ${colors[i]}` }}>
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
