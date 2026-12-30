export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-text">
          <h1>This page doesn&apos;t exist.</h1>
          <p>It may have moved when the site was redesigned.</p>
          <div className="actions"><a className="button light" href="/#projects">See the projects</a></div>
        </div>
      </div>
    </section>
  )
}
