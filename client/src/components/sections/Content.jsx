import reelChallenge from '../../assets/images/reel-challenge.jpg'
import reelLists from '../../assets/images/reel-lists.jpg'
import reelSlicing from '../../assets/images/reel-slicing.jpg'
import { profile } from '../../data/profile'

const stats = [
  { value: '+25', label: 'درس بايثون', color: 'border-pink' },
  { value: '4', label: 'جولات تحدي', color: 'border-orange' },
  { value: '2', label: 'هويتين: لايت ودارك', color: 'border-leaf' },
]

const reelFrame = 'rounded-[28px] border-[6px] border-cream bg-[#23324A] object-cover'

function Content() {
  return (
    <section id="content" className="wrap py-28 md:py-[140px]">
      <div className="relative flex flex-wrap items-center gap-14 overflow-hidden rounded-[48px] bg-[#16223A] bg-[radial-gradient(circle_at_15%_50%,rgb(226_85_123/0.22),transparent_40%),radial-gradient(circle_at_90%_10%,rgb(255_227_110/0.12),transparent_35%)] px-7 py-14 text-cream shadow-deep md:px-16 md:py-[72px] dark:ring-1 dark:ring-line">
        <div className="flex min-w-0 flex-[999_1_440px] flex-col gap-5">
          <span dir="ltr" className="flex items-center justify-end gap-3 font-mono text-[13px] tracking-[4px] text-pink">
            <span>05</span>
            <i className="h-px w-10 bg-current" />
            <span>CONTENT</span>
          </span>
          <h2 dir="ltr" className="text-right font-hand text-7xl leading-[0.9] whitespace-nowrap md:text-[104px]">
            Alya loading<span className="text-pink">.</span>
            <span className="text-orange">.</span>
            <span className="text-leaf">.</span>
          </h2>
          <p className="text-xl font-light text-[#C9CFDA]">
            صفحتي التعليمية بالعربي: سلسلة بايثون يومية من الصفر، وتحديات تفاعلية، ومصطلحات الذكاء الاصطناعي ببساطة — وكل ريل مصمم بهوية بصرية خاصة.
          </p>
          <div className="grid grid-cols-3 gap-3.5">
            {stats.map((s) => (
              <div key={s.label} className={`border-t-2 pt-3 ${s.color}`}>
                <b className="block font-mono text-[30px] font-medium">{s.value}</b>
                <span className="text-sm text-[#8E99AD]">{s.label}</span>
              </div>
            ))}
          </div>
          <a
            href={profile.socials.find((s) => s.label === 'Instagram').href}
            target="_blank"
            rel="noreferrer"
            className="self-start rounded-2xl bg-sun px-7 py-3.5 font-bold text-[#16223A] transition hover:-translate-y-0.5"
          >
            شوف الصفحة على إنستغرام ↗
          </a>
        </div>

        <div className="flex flex-[1_1_560px] justify-center">
          <div className="flex h-[300px] origin-top scale-[0.7] items-center justify-center sm:h-auto sm:scale-100 sm:py-5">
            <img src={reelChallenge} alt="غلاف ريل تحدي بايثون" className={`h-[348px] w-[196px] -translate-x-10 -rotate-8 shadow-[0_30px_60px_rgb(0_0_0/0.5)] ${reelFrame}`} />
            <img src={reelLists} alt="غلاف ريل القوائم بالوضع الليلي" className={`relative z-10 h-[405px] w-[228px] shadow-[0_40px_80px_rgb(0_0_0/0.55)] ${reelFrame}`} />
            <img src={reelSlicing} alt="غلاف ريل التقطيع" className={`h-[348px] w-[196px] translate-x-10 rotate-8 shadow-[0_30px_60px_rgb(0_0_0/0.5)] ${reelFrame}`} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Content
