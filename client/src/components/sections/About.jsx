import { IconBrain, IconBug, IconCalendarCheck, IconChartDots, IconCode, IconDatabase, IconLanguage, IconMessageLanguage, IconPalette, IconSchool, IconSitemap } from '@tabler/icons-react'
import SectionTitle from '../ui/SectionTitle'
import { useLanguage } from '../../i18n/language'

const traitStyles = [
  { Icon: IconCode, className: 'bg-pink text-white' },
  { Icon: IconPalette, className: 'bg-orange text-white' },
  { Icon: IconCalendarCheck, className: 'bg-sun text-navy' },
  { Icon: IconMessageLanguage, className: 'bg-leaf text-white' },
]

const courseStyles = [
  { Icon: IconBrain, className: 'bg-pink/15 text-pink' },
  { Icon: IconChartDots, className: 'bg-orange/15 text-orange' },
  { Icon: IconLanguage, className: 'bg-sun/30 text-sun-ink' },
  { Icon: IconDatabase, className: 'bg-leaf/15 text-leaf' },
  { Icon: IconBug, className: 'bg-sky/15 text-sky' },
  { Icon: IconSitemap, className: 'bg-ink/10 text-ink' },
]

function About() {
  const { t } = useLanguage()
  const { headline } = t.about

  return (
    <section id="about" className="wrap flex flex-col gap-14 pt-28 pb-24 md:pt-[140px] md:pb-[130px]">
      <SectionTitle number="01" label="ABOUT" title={t.about.title} note="“still loading — and loving every step.”" />

      <div data-reveal-group className="grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="relative flex flex-col gap-6 overflow-hidden rounded-panel navy-panel p-8 shadow-deep md:p-12">
          <span aria-hidden="true" className="drift absolute -bottom-16 end-4 font-ruqaa text-[260px] leading-none text-pink/15">
            ”
          </span>

          <span data-cue="write" style={{ '--cue-delay': '250ms' }} dir="ltr" className="self-start font-hand text-4xl leading-none text-pink-light">
            {t.about.hi}
          </span>
          <p data-cue="title" style={{ '--cue-delay': '400ms' }} className="relative font-ruqaa text-4xl leading-[1.3] font-bold md:text-5xl">
            {headline.before}
            <span data-cue="mark" style={{ '--cue-delay': '1100ms' }} className="marker text-pink-light">{headline.mark}</span>
            {headline.after}
          </p>
          <p data-cue="rise" style={{ '--cue-delay': '650ms' }} className="relative max-w-[620px] text-lg leading-[1.9] font-light text-cream-mut md:text-xl">{t.about.bio}</p>

          <ul className="relative mt-2 grid grid-cols-2 gap-5 sm:grid-cols-4">
            {t.about.traits.map((label, i) => {
              const { Icon, className } = traitStyles[i]
              return (
                <li key={label} className="group flex flex-col items-center gap-2 text-center">
                  <span data-cue="pop" style={{ '--cue-delay': `${850 + i * 120}ms` }} className={`grid h-14 w-14 place-items-center rounded-full transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[8deg] ${className}`}>
                    <Icon size={26} stroke={1.8} />
                  </span>
                  <span className="text-[15px] text-cream-mut">{label}</span>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-panel bg-sun p-8 text-navy shadow-float">
            <IconSchool size={130} stroke={1.2} className="sway absolute -top-2 end-3 opacity-15" aria-hidden="true" />
            <span className="eyebrow block">EDUCATION</span>
            <p className="relative mt-3 text-xl font-semibold">{t.about.degree}</p>
            <p className="relative text-[15px] opacity-80">{t.about.school}</p>
            <p data-cue="title" style={{ '--cue-delay': '350ms' }} className="relative mt-4 font-ruqaa text-6xl leading-none font-bold">2027</p>
          </div>

          <ul data-reveal-group className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {t.about.courses.map((name, i) => {
              const { Icon, className } = courseStyles[i]
              return (
                <li key={name} className="group flex items-center gap-3 rounded-[18px] border border-line bg-card px-3.5 py-3 text-[15px] transition-colors duration-300 hover:border-pink/50">
                  <span className={`grid h-10 w-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 flex-none place-items-center rounded-xl ${className}`}>
                    <Icon size={20} stroke={1.8} />
                  </span>
                  {name}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About
