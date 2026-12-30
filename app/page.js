import Visual from '../components/visuals'
import { getProjects } from '../lib/projects'

const jobs = [
  {
    role: 'Data/AI Engineer',
    company: 'Permodalan Nasional Berhad',
    when: 'May 2026 to present',
    where: 'Kuala Lumpur, Malaysia',
    what: 'Moved more than 1,000 tables from an on-premise data warehouse to Microsoft Fabric. Built a conversational AI layer that cut data requests from 5 days to 5 minutes.'
  },
  {
    role: 'Data Analyst',
    company: 'Suruhanjaya Syarikat Malaysia',
    when: 'June 2025 to May 2026',
    where: 'Kuala Lumpur, Malaysia',
    what: 'Built an automated reporting pipeline and interactive dashboards with Python and SQL, cutting manual reporting work.'
  },
  {
    role: 'Data Analyst',
    company: 'Bayer Crop Science',
    when: 'May 2024 to April 2025',
    where: 'Dormagen, Germany',
    what: 'Built production data pipelines on AWS and Google BigQuery, cut yearly cloud costs by 15%, and brought more than 15 dashboards into one Tableau environment.'
  },
  {
    role: 'Site Assistant',
    company: 'WuXi Biologics',
    when: 'July 2023 to February 2024',
    where: 'Wuppertal, Germany',
    what: 'Automated production planning data and cut scheduling conflicts by 20%.'
  }
]

const skills = [
  ['Languages', 'Python, SQL, JavaScript'],
  ['Cloud and data', 'Microsoft Fabric, AWS, BigQuery, Docker, CI/CD'],
  ['Machine learning', 'TensorFlow, Keras, PyTorch, scikit-learn'],
  ['Dashboards and apps', 'Power BI, Tableau, Plotly, Streamlit']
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
          {project.timeline}. {project.tools}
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
            <h1>Adham Arif builds data platforms and AI tools that save people time.</h1>
            <p>
              Data &amp; AI Engineer in Kuala Lumpur, with three years of experience in Malaysia and Germany. I build cloud
              data platforms, automated pipelines and AI tools for business users.
            </p>
            <div className="actions">
              <a className="button light" href="#projects">See the projects</a>
              <a className="button outline" href="/adham-arif-cv.pdf">View CV (PDF)</a>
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

      <section id="experience" className="experience">
        <div className="wrap">
          <h2>Experience</h2>
          <ol>
            {jobs.map((job) => (
              <li key={job.company}>
                <p className="when">
                  {job.when}
                  <br />
                  {job.where}
                </p>
                <div>
                  <h3>
                    {job.role}, {job.company}
                  </h3>
                  <p>{job.what}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="about" className="about">
        <div className="wrap">
          <div>
            <h2>About me</h2>
            <p>
              I studied Data Science, Artificial Intelligence and Intelligent Systems at Düsseldorf University of
              Applied Sciences (HSD), graduating in 2025. I speak English, German and Malay.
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
