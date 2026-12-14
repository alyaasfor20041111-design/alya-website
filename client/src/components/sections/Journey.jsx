import SectionTitle from '../ui/SectionTitle'
import { useLanguage } from '../../i18n/language'

const colors = ['var(--color-sky)', 'var(--color-orange)', 'var(--color-pink)', 'var(--color-leaf)']
const inks = ['var(--sky-ink)', 'var(--orange-ink)', 'var(--pink-ink)', 'var(--leaf-ink)']

function Journey() {
  const { t } = useLanguage()
  const stops = t.journey.stops.map((stop, i) => ({ ...stop, color: colors[i], ink: inks[i] }))

  return (
    <section id="journey" className="border-y border-line bg-alt">
      <div className="wrap flex flex-col gap-[70px] py-28 md:py-[140px]">
        <SectionTitle number="07" label="JOURNEY" title={t.journey.title} note={t.journey.note} />
        <ol data-reveal-group className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {stops.map((stop) => (
            <li key={stop.title} className="relative flex flex-col gap-1.5 border-t-2 border-line pt-[30px] pe-6">
              <i className="absolute start-0 -top-3 h-[22px] w-[22px] rounded-full" style={{ background: stop.color, boxShadow: `0 0 0 6px color-mix(in srgb, ${stop.color} 18%, transparent)` }} />
              <span className="text-[15px] font-semibold" style={{ color: stop.ink }}>
                {stop.when}
              </span>
              <b className="text-[22px] font-semibold">{stop.title}</b>
              <span className="text-base text-mut">{stop.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Journey
