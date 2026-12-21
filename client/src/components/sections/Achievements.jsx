import SectionTitle from '../ui/SectionTitle'
import { profile } from '../../data/profile'
import { IconBrandInstagram, IconBrandPython, IconBuildingStore, IconFlag, IconPuzzle } from '@tabler/icons-react'
import { useLanguage } from '../../i18n/language'

const highlightStyles = [
  { Icon: IconBrandPython, value: profile.stats.pythonLessons, color: 'var(--color-orange)' },
  { Icon: IconBuildingStore, value: '01', color: 'var(--color-leaf)' },
  { Icon: IconPuzzle, value: '4', color: 'var(--color-sky)' },
]

const bars = [30, 42, 38, 58, 70, 84, 100]

const tint = (color, amount) => `color-mix(in srgb, ${color} ${amount}%, transparent)`

function IconBadge({ Icon, color, background }) {
  return (
    <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl" style={{ color, background }}>
      <Icon size={24} stroke={1.75} />
    </span>
  )
}

function Achievements() {
  const { t } = useLanguage()
  const { views, competition } = t.achievements
  const highlights = highlightStyles.map((style, i) => ({ ...style, ...t.achievements.highlights[i] }))

  return (
    <section id="awards" className="border-y border-line bg-alt">
      <div className="wrap flex flex-col gap-14 py-28 md:py-[140px]">
        <SectionTitle number="02" label="ACHIEVEMENTS" title={t.achievements.title} note={t.achievements.note} />

        <div data-reveal-group className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr]">
          <article className="flex flex-col justify-between gap-10 rounded-[30px] navy-panel p-8 shadow-deep sm:col-span-2 md:p-10 lg:col-span-1 lg:row-span-2">
            <div>
              <IconBadge Icon={IconBrandInstagram} color="var(--color-pink-light)" background={tint('var(--color-pink-light)', 18)} />
              <span dir="ltr" className="inline-block font-mono text-7xl leading-none text-pink-light md:text-[84px]">
                {profile.stats.views}
              </span>
              <h3 className="mt-5 text-2xl leading-relaxed font-semibold">
                {views.before}
                <mark className="rounded bg-sun/25 px-1 text-sun">{views.mark}</mark>
                {views.after}
              </h3>
              <p className="mt-2 text-base text-cream-mut">
                {views.sub}{' '}
                <span dir="ltr" className="whitespace-nowrap">
                  Alya Loading
                </span>
                .
              </p>
            </div>
            <div aria-hidden="true" className="flex h-16 items-end gap-2">
              {bars.map((h, i) => (
                <i key={i} className={`flex-1 rounded-t-md rounded-b-sm ${i === bars.length - 1 ? 'bg-pink-light' : 'bg-pink-light/35'}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </article>

          {highlights.map(({ Icon, value, title, mark, after, text, color }) => (
            <article key={value} data-tilt className="card-glow relative overflow-hidden rounded-[30px] p-8 shadow-soft">
              <IconBadge Icon={Icon} color={color} background={tint(color, 15)} />
              <span dir="ltr" className="inline-block font-mono text-5xl leading-none" style={{ color }}>
                {value}
              </span>
              <h3 className="mt-4 mb-1.5 text-lg leading-relaxed font-semibold">
                {title}
                <mark className="rounded bg-transparent px-1 text-ink" style={{ background: tint(color, 22) }}>
                  {mark}
                </mark>
                {after}
              </h3>
              {text && <p className="text-[15px] text-mut">{text}</p>}
              <span aria-hidden="true" className="absolute -bottom-6 end-3 font-ruqaa text-[110px] leading-none text-ink/5">
                {value.replace('+', '')}
              </span>
            </article>
          ))}

          <article className="flex flex-col justify-center rounded-[30px] border border-dashed border-line p-8">
            <IconBadge Icon={IconFlag} color="var(--color-navy)" background="var(--color-sun)" />
            <h3 className="mb-1.5 text-lg font-semibold">{competition.title}</h3>
            <p className="text-[15px] text-mut">{competition.text}</p>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Achievements
