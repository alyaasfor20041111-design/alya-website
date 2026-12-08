import SectionTitle from '../ui/SectionTitle'

const traits = ['كود نظيف', 'تصميم دقيق', 'تعلّم يومي', 'محتوى بالعربي']

const learning = [
  { name: 'Python', status: '25/26', width: '96%', color: 'bg-leaf' },
  { name: 'Backend', status: 'بداية', width: '20%', color: 'bg-orange' },
  { name: 'AI Engineering', status: '2027', width: '8%', color: 'bg-pink' },
]

const tools = [
  { name: 'React', color: 'bg-[#4A8BE0]' },
  { name: 'JavaScript', color: 'bg-[#D4A500]' },
  { name: 'Tailwind', color: 'bg-leaf' },
  { name: 'HTML · CSS', color: 'bg-pink' },
  { name: 'Git · GitHub', color: 'bg-orange' },
  { name: 'Python', color: 'bg-pink' },
  { name: 'Flutter', color: 'bg-[#4A8BE0]' },
]

const courses = ['الذكاء الاصطناعي', 'تعلّم الآلة', 'معالجة اللغات', 'تنقيب البيانات', 'اختبار البرمجيات', 'نظم المعلومات']

function About() {
  return (
    <section id="about" className="mx-auto flex max-w-[1300px] flex-col gap-14 px-5 pt-28 pb-24 md:px-8 md:pt-[140px] md:pb-[130px]">
      <SectionTitle number="01" label="ABOUT" title="قصّتي باختصار" note="“still loading — and loving every step.”" />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        <div className="relative flex flex-col justify-between gap-9 overflow-hidden rounded-panel bg-navy p-8 text-cream md:col-span-2 md:p-12 lg:row-span-2 dark:bg-[#0E1628] dark:ring-1 dark:ring-line">
          <span aria-hidden="true" className="absolute -top-10 left-5 font-ruqaa text-[300px] leading-none text-pink/15">
            ”
          </span>
          <p className="relative text-[22px] leading-[1.85] font-light md:text-[27px]">
            طالبة <b className="font-semibold">هندسة برمجيات</b> بجامعة باشاك شهير. بحوّل الأفكار لواجهات واضحة، وبهتم بأصغر تفصيلة بالتصميم والكود. هلأ عم أبني طريقي لـ
            <span className="font-semibold text-pink">هندسة الذكاء الاصطناعي</span>، وبعلّم اللي بتعلّمه بالعربي.
          </p>
          <div className="relative flex flex-wrap gap-2.5 text-[15px] text-[#C9CFDA]">
            {traits.map((t) => (
              <span key={t} className="rounded-full border border-current px-4 py-1.5">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="card-glow flex flex-col gap-2.5 rounded-[30px] p-8">
          <span dir="ltr" className="text-right font-mono text-xs tracking-[3px] text-leaf">
            EDUCATION
          </span>
          <b className="text-[21px] leading-snug font-semibold">بكالوريوس هندسة البرمجيات</b>
          <span className="text-[15px] text-mut">كلية الهندسة والتكنولوجيا · جامعة باشاك شهير</span>
          <span className="mt-auto self-start rounded-full bg-leaf/15 px-3.5 py-0.5 font-mono text-sm text-leaf">→ 2027</span>
        </div>

        <div className="card-glow flex flex-col gap-3.5 rounded-[30px] p-8">
          <span dir="ltr" className="text-right font-mono text-xs tracking-[3px] text-orange">
            NOW LEARNING
          </span>
          {learning.map((item) => (
            <div key={item.name} className="flex flex-col gap-1.5 text-[15px]">
              <span className="flex justify-between">
                <span dir="ltr">{item.name}</span>
                <span className={`text-soft ${/\d/.test(item.status) ? 'font-mono' : ''}`}>{item.status}</span>
              </span>
              <span className="flex h-[7px] overflow-hidden rounded-md bg-track">
                <i className={`rounded-md ${item.color}`} style={{ width: item.width }} />
              </span>
            </div>
          ))}
        </div>

        <div className="card-glow flex flex-col gap-4 rounded-[30px] px-8 py-[30px] md:col-span-2">
          <span dir="ltr" className="text-right font-mono text-xs tracking-[3px] text-pink">
            TOOLKIT
          </span>
          <div dir="ltr" className="flex flex-wrap justify-end gap-2.5">
            {tools.map((tool) => (
              <span key={tool.name} className="flex items-center gap-2 rounded-[14px] border border-line bg-tint px-4 py-2 font-mono text-[15px]">
                <i className={`h-2 w-2 rounded-full ${tool.color}`} />
                {tool.name}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 text-sm text-soft">
            <span>مواد درستها:</span>
            {courses.map((c) => (
              <span key={c} className="rounded-full border border-line px-3 py-0.5">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
