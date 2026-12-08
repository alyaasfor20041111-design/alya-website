function CardCover({ project }) {
  const number = <span className="absolute top-2.5 right-5 font-mono text-[70px] leading-none text-white/20">{project.number}</span>

  if (project.image) {
    return (
      <div className="relative h-[220px] overflow-hidden bg-leaf">
        <img src={project.image} alt={`الصفحة الرئيسية لـ ${project.title}`} className="h-full w-full object-cover object-top" />
        {number}
      </div>
    )
  }

  return (
    <div className="stripes relative flex h-[220px] flex-col items-center justify-center gap-2.5 text-white" style={{ backgroundColor: project.color }}>
      {number}
      <span dir="ltr" className="font-hand text-[42px] leading-none">
        {project.note}
      </span>
      <span className="rounded-full bg-white/20 px-3.5 py-0.5 text-sm font-bold">{project.status}</span>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="card-glow flex flex-col overflow-hidden rounded-[30px]">
      <CardCover project={project} />
      <div className="flex grow flex-col gap-2.5 p-[30px]">
        <span className="eyebrow" style={{ color: project.color }}>
          {project.tag}
        </span>
        <h3 className="text-[26px] font-semibold">{project.title}</h3>
        <p className="text-base text-mut">{project.summary}</p>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="mt-auto text-base font-semibold hover:text-pink">
            زيارة الموقع ↗
          </a>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
