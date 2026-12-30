import Visual from '../components/visuals'
import { getProjects } from '../lib/projects'

const skills = [
  ['Languages', 'Python, SQL'],
  ['Machine learning', 'TensorFlow, PyTorch, transfer learning, autoencoders'],
  ['Images and data', 'OpenCV, Pandas, SQLite'],
  ['Charts and apps', 'Plotly, Matplotlib, Streamlit']
]

function Card({ project, featured }) {
  return (
    <article className={featured ? 'card featured' : 'card'}>
      <Visual name={project.visual} />
      <div className="card-text">
        <h3>
          <a href={`/projects/${project.slug}`}>{project.title}</a>
        </h3>
        <p>{project.summary}</p>
        <p className="meta">
          {project.date}. {project.tools}
        </p>
        <span className="more" aria-hidden="true">Read the case study</span>
      </div>
    </article>
  )
}

export default function Home() {
  const [first, ...rest] = getProjects()
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>Adham Arif builds machine learning that understands images.</h1>
            <p>
              Data Science graduate from Düsseldorf University of Applied Sciences. I work in Python, SQL and machine
              learning, and I&apos;m open to data and AI roles and freelance projects.
            </p>
            <div className="actions">
              <a className="button light" href="#projects">See the projects</a>
              <a className="button outline" href="#contact">Get in touch</a>
            </div>
          </div>
          <figure>
            <div className="portrait">
              <img className="clusters" src="/images/image-clusters.webp" width="1408" height="762" alt="Map of image clusters from the Image Recommender project" />
              <div className="disc">
                <img src="/images/adham-arif.webp" width="380" height="450" alt="Adham Arif" />
              </div>
            </div>
            <figcaption>Behind me: 214,005 images from my recommender project, grouped by visual similarity.</figcaption>
          </figure>
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="wrap">
          <h2>Four projects, from pixels to predictions</h2>
          <Card project={first} featured />
          <div className="cards">
            {rest.map((project) => (
              <Card key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="wrap">
          <div>
            <h2>About me</h2>
            <p>
              I studied Data Science at Düsseldorf University of Applied Sciences (HSD). My projects take raw data
              through cleaning, modelling and evaluation to something people can see and use.
            </p>
          </div>
          <dl>
            {skills.map(([name, list]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
