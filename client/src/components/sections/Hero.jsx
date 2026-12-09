import alya from '../../assets/images/alya.png'
import { IconBrandPython, IconBriefcase, IconNotebook, IconSchool } from '@tabler/icons-react'
import { articles } from '../../data/articles'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { useLanguage } from '../../i18n/language'

const stats = [
  { key: 'projects', value: projects.length, Icon: IconBriefcase, className: 'bg-pink text-white' },
  { key: 'lessons', value: profile.stats.pythonLessons, Icon: IconBrandPython, className: 'bg-orange text-white' },
  { key: 'articles', value: articles.length, Icon: IconNotebook, className: 'bg-sun text-navy' },
  { key: 'graduation', value: '2027', Icon: IconSchool, className: 'bg-leaf text-white' },
]

const skills = [
  { name: 'REACT', color: 'bg-sky' },
  { name: 'NEXT.JS', color: 'bg-ink' },
  { name: 'JAVASCRIPT', color: 'bg-sun' },
  { name: 'NODE.JS', color: 'bg-leaf' },
  { name: 'TAILWIND', color: 'bg-sky' },
  { name: 'HTML / CSS', color: 'bg-orange' },
  { name: 'GIT', color: 'bg-orange' },
  { name: 'GITHUB', color: 'bg-ink' },
  { name: 'PYTHON', color: 'bg-sun' },
  { name: 'AI', color: 'bg-pink' },
]

function SkillsMarquee() {
  return (
    <div dir="ltr" className="overflow-hidden border-t border-line py-6 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="marquee flex w-max gap-3">
        {[...skills, ...skills].map((skill, i) => (
          <span key={i} aria-hidden={i >= skills.length} className="flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 font-mono text-sm tracking-[1px] text-mut">
            <i className={`h-2 w-2 rounded-full ${skill.color}`} />
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  )
}

function Portrait({ alt }) {
  return (
    <div className="h-[370px] w-[330px] sm:h-[540px] sm:w-[480px]">
      <div className="relative h-[540px] w-[480px] origin-top-right scale-[0.6875] ltr:origin-top-left sm:scale-100">
        <div className="absolute inset-x-2.5 top-5 bottom-10 rounded-full border border-dashed border-line" />

        <div data-depth="18" className="absolute top-[50px] left-[50px] h-[380px] w-[380px] rounded-full bg-[conic-gradient(from_200deg,var(--color-pink),var(--color-orange),var(--color-sun),var(--color-leaf),var(--color-pink))] p-1.5 shadow-deep">
          <img src={alya} alt={alt} className="h-full w-full rounded-full border-[6px] border-bg bg-sun-soft object-cover object-top" />
        </div>

        <div data-depth="44" dir="ltr" className="absolute top-[70px] -right-4 rotate-4 rounded-2xl bg-navy px-4 py-3 font-mono text-[15px] text-cream shadow-float dark:ring-1 dark:ring-line">
          <span className="text-pink">const</span> dev = <span className="text-leaf">"Alya"</span>
        </div>

        <div data-depth="-30" dir="ltr" className="absolute right-2.5 bottom-[30px] flex flex-col gap-2 rounded-[18px] border border-line bg-card px-[18px] py-3.5 shadow-float">
          <span className="flex justify-between gap-8 font-hand text-2xl leading-none">
            Alya loading...
            <span className="font-mono text-[13px] text-pink">5%</span>
          </span>
          <span className="flex h-2 w-[190px] overflow-hidden rounded-md bg-track">
            <i className="w-[5%] rounded-md bg-pink" />
          </span>
        </div>
      </div>
    </div>
  )
}

function Hero() {
  const { t } = useLanguage()

  return (
    <section id="top" className="hero-bg relative overflow-hidden">
      <div data-reveal-group className="wrap flex flex-wrap items-center gap-12 pt-16 md:pt-[90px]">
        <div className="flex min-w-0 flex-[999_1_600px] flex-col gap-6">
          <div className="flex flex-wrap gap-2.5">
            <span className="flex items-center gap-2.5 rounded-full border border-line bg-tint px-[18px] py-[7px] text-[15px] text-mut">
              <i className="h-[9px] w-[9px] rounded-full bg-leaf shadow-[0_0_0_5px_rgb(58_165_122/0.22)]" />
              {t.hero.available}
            </span>
          </div>

          <div>
            <p className="mb-1 font-hand text-[40px] leading-none text-pink" dir="ltr">
              {t.hero.hello}
            </p>
            <h1 data-reveal="title" style={{ '--reveal-delay': '150ms' }} className="font-ruqaa text-[76px] leading-[1.05] font-bold whitespace-nowrap sm:text-[110px] lg:text-[150px] ltr:text-[54px] ltr:sm:text-[96px] ltr:lg:text-[124px]">
              {t.hero.first} <span className="text-pink">{t.hero.last}</span>
            </h1>
          </div>

          <p className="max-w-[580px] text-xl leading-[1.7] font-light text-mut sm:text-2xl">{t.hero.tagline}</p>

          <div className="mt-1 flex flex-wrap items-center gap-3.5">
            <a href="#work" data-magnetic className="rounded-[18px] bg-ink px-9 py-[18px] text-lg font-bold text-bg shadow-float transition hover:opacity-90">
              {t.hero.browse}
            </a>
            <a href="#contact" data-magnetic className="rounded-[18px] border border-line bg-tint px-8 py-[17px] text-lg font-semibold transition hover:border-pink">
              {t.hero.contact}
            </a>
          </div>
        </div>

        <div className="flex flex-[1_1_460px] justify-center">
          <Portrait alt={t.hero.portraitAlt} />
        </div>
      </div>

      <div className="wrap pt-14 md:pt-[60px]">
        <ul data-reveal className="mx-auto grid max-w-[1000px] grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {stats.map(({ key, value, Icon, className }, i) => (
            <li key={key} className={`blob flex aspect-square flex-col items-center justify-center gap-1.5 text-center shadow-float ${className}`} style={{ animationDelay: `${-i * 1.8}s` }}>
              <Icon size={28} stroke={1.8} />
              <b className="font-ruqaa text-[40px] leading-none sm:text-5xl">{value}</b>
              <span className="text-sm font-medium">{t.hero.stats[key]}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center pt-10">
        <span dir="ltr" className="flex flex-col items-center gap-2 font-mono text-[11px] tracking-[4px] text-soft">
          SCROLL
          <i className="h-[46px] w-px bg-gradient-to-b from-pink to-transparent" />
        </span>
      </div>

      <div className="wrap pt-2.5">
        <SkillsMarquee />
      </div>
    </section>
  )
}

export default Hero
