import { Link } from 'react-router-dom'
import CardCover from './CardCover'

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
        <Link to={`/work/${project.slug}`} className="mt-auto text-base font-semibold hover:text-pink">
          التفاصيل ←
        </Link>
      </div>
    </article>
  )
}

export default ProjectCard
