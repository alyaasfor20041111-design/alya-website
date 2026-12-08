function BrowserFrame({ project }) {
  return (
    <div className="relative flex min-h-[320px] min-w-0 flex-[1_1_620px] items-end overflow-hidden rounded-card bg-leaf bg-[radial-gradient(circle_at_80%_0%,rgb(255_255_255/0.25),transparent_50%)] px-6 pt-14 md:px-11">
      <span className="absolute top-3.5 right-7 font-mono text-[130px] leading-none text-white/15">{project.number}</span>

      <div className="relative w-full overflow-hidden rounded-t-2xl shadow-[0_-10px_50px_rgb(0_0_0/0.25)]">
        <div dir="ltr" className="flex items-center gap-2 border-b border-[#E6E6E6] bg-white px-3.5 py-2.5">
          <i className="h-[11px] w-[11px] rounded-full bg-pink" />
          <i className="h-[11px] w-[11px] rounded-full bg-orange" />
          <i className="h-[11px] w-[11px] rounded-full bg-leaf" />
          <span className="ml-3 grow rounded-lg bg-[#F2F2F2] px-3 py-0.5 font-mono text-xs text-[#6B6B6B]">{project.slug}</span>
        </div>
        <img src={project.image} alt={`الصفحة الرئيسية لـ ${project.title}`} className="block w-full" />
      </div>

      {project.category !== 'desktop' && (
        <div className="absolute bottom-6 left-6 hidden h-[300px] w-[150px] rounded-[30px] bg-navy p-2 shadow-[0_30px_60px_rgb(0_0_0/0.45)] sm:block">
          <div className="h-full w-full overflow-hidden rounded-[23px] bg-white">
            <img src={project.image} alt={`${project.title} على الموبايل`} className="h-full w-full object-cover object-[75%_top]" />
          </div>
        </div>
      )}
    </div>
  )
}

export default BrowserFrame
