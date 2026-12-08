import {
  IconBrain,
  IconBug,
  IconCalendarCheck,
  IconChartDots,
  IconCode,
  IconDatabase,
  IconLanguage,
  IconMessageLanguage,
  IconPalette,
  IconSchool,
  IconSitemap,
} from '@tabler/icons-react'
import SectionTitle from '../ui/SectionTitle'

const traits = [
  { label: 'كود نظيف', Icon: IconCode, className: 'bg-pink text-white' },
  { label: 'تصميم دقيق', Icon: IconPalette, className: 'bg-orange text-white' },
  { label: 'تعلّم يومي', Icon: IconCalendarCheck, className: 'bg-sun text-[#16223A]' },
  { label: 'محتوى بالعربي', Icon: IconMessageLanguage, className: 'bg-leaf text-white' },
]

const courses = [
  { name: 'الذكاء الاصطناعي', Icon: IconBrain, className: 'bg-pink/15 text-pink' },
  { name: 'تعلّم الآلة', Icon: IconChartDots, className: 'bg-orange/15 text-orange' },
  { name: 'معالجة اللغات', Icon: IconLanguage, className: 'bg-sun/30 text-sun-ink' },
  { name: 'تنقيب البيانات', Icon: IconDatabase, className: 'bg-leaf/15 text-leaf' },
  { name: 'اختبار البرمجيات', Icon: IconBug, className: 'bg-sky/15 text-sky' },
  { name: 'نظم المعلومات', Icon: IconSitemap, className: 'bg-ink/10 text-ink' },
]

function About() {
  return (
    <section id="about" className="wrap flex flex-col gap-14 pt-28 pb-24 md:pt-[140px] md:pb-[130px]">
      <SectionTitle number="01" label="ABOUT" title="قصّتي باختصار" note="“still loading — and loving every step.”" />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="relative flex flex-col gap-6 overflow-hidden rounded-[34px] bg-navy p-8 text-cream shadow-deep md:p-12 dark:bg-[#0E1628] dark:ring-1 dark:ring-line">
          <span aria-hidden="true" className="absolute -bottom-16 left-4 font-ruqaa text-[260px] leading-none text-pink/15">
            ”
          </span>

          <span dir="ltr" className="text-right font-hand text-4xl leading-none text-[#EE6A8D]">
            hi, I'm Alya
          </span>
          <p className="relative font-ruqaa text-4xl leading-[1.3] font-bold md:text-5xl">
            بحوّل الأفكار لأنظمة <span className="text-[#EE6A8D]">واضحة</span> وسهلة.
          </p>
          <p className="relative max-w-[620px] text-lg leading-[1.9] font-light text-[#C9CFDA] md:text-xl">
            طالبة هندسة برمجيات بجامعة باشاك شهير. بهتم بأصغر تفصيلة بالتصميم والكود، وبشارك اللي بتعلّمه بالعربي على صفحتي Alya Loading.
          </p>

          <ul className="relative mt-2 grid grid-cols-2 gap-5 sm:grid-cols-4">
            {traits.map(({ label, Icon, className }) => (
              <li key={label} className="flex flex-col items-center gap-2 text-center">
                <span className={`grid h-14 w-14 place-items-center rounded-full ${className}`}>
                  <Icon size={26} stroke={1.8} />
                </span>
                <span className="text-[15px] text-[#C9CFDA]">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-[34px] bg-sun p-8 text-[#16223A] shadow-float">
            <IconSchool size={130} stroke={1.2} className="absolute -top-2 left-3 opacity-15" aria-hidden="true" />
            <span className="eyebrow block">EDUCATION</span>
            <p className="relative mt-3 text-xl font-semibold">بكالوريوس هندسة البرمجيات</p>
            <p className="relative text-[15px] opacity-80">جامعة باشاك شهير · كلية الهندسة والتكنولوجيا</p>
            <p className="relative mt-4 font-ruqaa text-6xl leading-none font-bold">2027</p>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {courses.map(({ name, Icon, className }) => (
              <li key={name} className="flex items-center gap-3 rounded-[18px] border border-line bg-card px-3.5 py-3 text-[15px]">
                <span className={`grid h-10 w-10 flex-none place-items-center rounded-xl ${className}`}>
                  <Icon size={20} stroke={1.8} />
                </span>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About
