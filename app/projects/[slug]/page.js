import Visual from '../../../components/visuals'
import { getProject, getProjects } from '../../../lib/projects'

export const dynamicParams = false

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { title, summary } = getProject((await params).slug)
  return {
    title,
    description: summary,
    openGraph: { siteName: 'Adham Arif', type: 'article', title, description: summary, images: ['/images/share.png'] }
  }
}

export default async function ProjectPage({ params }) {
  const { slug } = await params
  const projects = getProjects()
  const index = projects.findIndex((project) => project.slug === slug)
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  return (
    <article>
      <header className="project-header">
        <div className="wrap">
          <div>
            <h1>{project.title}</h1>
            <p className="lead">{project.headline}</p>
            <a className="button light" href={project.code}>View the code</a>
          </div>
          <Visual name={project.visual} />
        </div>
      </header>
      <div className="project-body">
        <div className="wrap">
          <dl className="facts">
            <div><dt>Finished</dt><dd>{project.date}</dd></div>
            <div><dt>Team</dt><dd>{project.team}</dd></div>
            <div><dt>Tools</dt><dd>{project.tools}</dd></div>
          </dl>
          <div className="prose" dangerouslySetInnerHTML={{ __html: project.html }} />
        </div>
      </div>
      <nav className="next-project" aria-label="Next project">
        <div className="wrap">
          <a href={`/projects/${next.slug}`}>Next project: {next.title}</a>
        </div>
      </nav>
    </article>
  )
}
