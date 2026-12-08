import alya from '../../assets/images/alya.png'
import { TrophyIcon } from '../ui/Icons'

const socials = [
  { label: 'LinkedIn', short: 'in', href: '#' },
  { label: 'GitHub', short: 'gh', href: 'https://github.com/alyaasfor20041111-design' },
  { label: 'Instagram', short: 'ig', href: 'https://www.instagram.com/alya.loading' },
]

const stats = [
  { value: '4', label: 'مشاريع حقيقية', color: 'text-pink' },
  { value: '+25', label: 'درس بايثون منشور', color: 'text-orange' },
  { value: '2026', label: 'مسابقة برمجية', color: 'text-pink' },
  { value: '2027', label: 'سنة التخرّج', color: 'text-leaf' },
]

const skills = ['REACT', 'JAVASCRIPT', 'TAILWIND', 'HTML / CSS', 'GIT', 'PYTHON', 'AI ENGINEERING']
const starColors = ['text-pink', 'text-orange', 'text-leaf']

function Portrait() {
  return (
    <div className="h-[370px] w-[330px] sm:h-[540px] sm:w-[480px]">
      <div className="relative h-[540px] w-[480px] origin-top-right scale-[0.6875] sm:scale-100">
        <div className="absolute inset-x-2.5 top-5 bottom-10 rounded-full border border-dashed border-line" />

        <div className="absolute top-[50px] left-[50px] h-[380px] w-[380px] rounded-full bg-[conic-gradient(from_200deg,#E2557B,#F08A3C,#FFE36E,#3AA57A,#E2557B)] p-1.5 shadow-[0_50px_100px_var(--shadow)]">
          <img
            src={alya}
            alt="رسمة عليا الكرتونية مع لابتوب"
            className="h-full w-full rounded-full border-[6px] border-bg bg-[#FFF1B8] object-cover object-top"
          />
        </div>

        <div dir="ltr" className="absolute top-[70px] -right-4 rotate-4 rounded-2xl bg-navy px-4 py-3 font-mono text-[15px] text-cream shadow-[0_20px_40px_var(--shadow)] dark:ring-1 dark:ring-line">
          <span className="text-pink">const</span> dev = <span className="text-leaf">"Alya"</span>
        </div>

        <div className="absolute top-[250px] -left-7 flex -rotate-4 items-center gap-2.5 rounded-[18px] bg-sun px-4 py-3 text-[#16223A] shadow-[0_20px_40px_var(--shadow)]">
          <TrophyIcon size={26} />
          <span className="flex flex-col leading-tight">
            <b className="text-[15px]">مسابقة برمجية</b>
            <span className="font-mono text-[13px]">2026</span>
          </span>
        </div>

        <div dir="ltr" className="absolute right-2.5 bottom-[30px] flex flex-col gap-2 rounded-[18px] border border-line bg-card px-[18px] py-3.5 shadow-[0_20px_40px_var(--shadow)]">
          <span className="flex justify-between gap-8 font-hand text-2xl leading-none">
            Alya loading...
            <span className="font-mono text-[13px] text-pink">72%</span>
          </span>
          <span className="flex h-2 w-[190px] overflow-hidden rounded-md bg-track">
            <i className="w-[72%] bg-gradient-to-r from-pink to-orange" />
          </span>
        </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_22%_38%,rgb(226_85_123/0.12),transparent_38%),radial-gradient(circle_at_80%_10%,rgb(255_227_110/0.3),transparent_35%),linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-[size:auto,auto,56px_56px,56px_56px] dark:bg-[radial-gradient(circle_at_22%_38%,rgb(226_85_123/0.16),transparent_38%),radial-gradient(circle_at_80%_10%,rgb(255_227_110/0.07),transparent_35%),linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)]"
    >
      <div className="mx-auto flex max-w-[1300px] flex-wrap items-center gap-12 px-5 pt-16 md:px-8 md:pt-[90px]">
        <div className="flex min-w-0 flex-[999_1_600px] flex-col gap-6">
          <div className="flex flex-wrap gap-2.5">
            <span className="flex items-center gap-2.5 rounded-full border border-line bg-tint px-[18px] py-[7px] text-[15px] text-mut">
              <i className="h-[9px] w-[9px] rounded-full bg-leaf shadow-[0_0_0_5px_rgb(58_165_122/0.22)]" />
              متاحة للتدريب والمشاريع
            </span>
            <span className="flex items-center gap-2 rounded-full bg-sun-soft px-[18px] py-[7px] text-[15px] font-semibold text-sun-ink">
              <TrophyIcon />
              مشاركة بمسابقة برمجية 2026
            </span>
          </div>

          <div>
            <p className="mb-1 font-hand text-[40px] leading-none text-pink" dir="ltr">
              hello, I'm
            </p>
            <h1 className="font-ruqaa text-[76px] leading-[1.05] font-bold whitespace-nowrap sm:text-[110px] lg:text-[150px]">
              عليا <span className="text-pink">عصفور</span>
            </h1>
          </div>

          <p className="max-w-[580px] text-xl leading-[1.7] font-light text-mut sm:text-2xl">
            مهندسة برمجيات بصمّم وببني واجهات <b className="font-semibold text-ink">نظيفة وبتحبّها الناس</b> — وعم أشق طريقي نحو هندسة الذكاء الاصطناعي.
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-3.5">
            <a href="#work" className="rounded-[18px] bg-ink px-9 py-[18px] text-lg font-bold text-bg shadow-[0_20px_44px_var(--shadow)] transition hover:-translate-y-0.5">
              شوف أعمالي ←
            </a>
            <a href="#contact" className="rounded-[18px] border border-line bg-tint px-8 py-[17px] text-lg font-semibold transition hover:border-pink">
              خلّينا نحكي
            </a>
            <div className="mr-2 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-[46px] w-[46px] place-items-center rounded-full border border-line font-mono text-sm transition hover:border-pink hover:text-pink"
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-[1_1_460px] justify-center">
          <Portrait />
        </div>
      </div>

      <div className="mx-auto max-w-[1300px] px-5 pt-14 md:px-8 md:pt-[60px]">
        <div className="grid grid-cols-2 rounded-card border border-line bg-card shadow-[0_30px_70px_var(--shadow)] md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col gap-1 px-8 py-7 ${i % 2 ? 'border-r border-line' : ''} ${i > 1 ? 'border-t border-line md:border-t-0' : ''} ${i === 2 ? 'md:border-r' : ''}`}>
              <b className={`font-mono text-[44px] leading-none font-medium ${s.color}`}>{s.value}</b>
              <span className="text-[15px] text-soft">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center pt-10">
        <span dir="ltr" className="flex flex-col items-center gap-2 font-mono text-[11px] tracking-[4px] text-soft">
          SCROLL
          <i className="h-[46px] w-px bg-gradient-to-b from-pink to-transparent" />
        </span>
      </div>

      <div className="mx-auto max-w-[1300px] px-5 pt-2.5 md:px-8">
        <div dir="ltr" className="flex flex-wrap justify-center gap-[18px] border-t border-line pt-[26px] pb-[30px] font-mono text-[15px] tracking-[2px] text-soft md:justify-between">
          {skills.map((skill, i) => (
            <span key={skill} className="flex gap-[18px]">
              {i > 0 && <span className={starColors[(i - 1) % 3]}>✦</span>}
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
