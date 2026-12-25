import { useLanguage } from '../../i18n/language'

function BrowserFrame({ project, basis = 'flex-[1_1_620px]' }) {
  const { t } = useLanguage()

  return (
    <div className={`relative flex min-h-[320px] min-w-0 ${basis} items-end overflow-hidden rounded-card border border-line bg-tint px-6 pt-12 md:px-11`} style={{ backgroundImage: `radial-gradient(120% 90% at 50% 120%, color-mix(in srgb, ${project.color} 26%, transparent), transparent 70%)` }}>

      <div className="relative w-full overflow-hidden rounded-t-2xl border border-b-0 border-line shadow-[0_-6px_30px_rgb(27_39_64/0.1)]">
        <div dir="ltr" className="flex items-center gap-2 border-b border-[#E6E6E6] bg-white px-3.5 py-2.5">
          <i className="h-[11px] w-[11px] rounded-full bg-pink" />
          <i className="h-[11px] w-[11px] rounded-full bg-orange" />
          <i className="h-[11px] w-[11px] rounded-full bg-leaf" />
          <span className="ml-3 grow rounded-lg bg-[#F2F2F2] px-3 py-0.5 font-mono text-xs text-[#6B6B6B]">{project.slug}</span>
        </div>
        <img src={project.image} alt={t.work.homeAlt(project.title)} className="block w-full" />
      </div>

      {project.mobileImage && (
        <div className="absolute end-6 bottom-6 hidden h-[300px] w-[150px] rounded-[30px] bg-navy p-2 shadow-[0_30px_60px_rgb(0_0_0/0.45)] sm:block">
          <div className="h-full w-full overflow-hidden rounded-[23px] bg-white">
            <img src={project.mobileImage} alt={t.work.mobileAlt(project.title)} loading="lazy" className="h-full w-full object-cover object-top" />
          </div>
        </div>
      )}
    </div>
  )
}

export default BrowserFrame
