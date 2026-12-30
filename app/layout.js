import '@fontsource-variable/schibsted-grotesk'
import './globals.css'

const title = 'Adham Arif | Data & AI Engineer'
const description =
  'Data & AI Engineer building cloud data platforms, automated pipelines and AI tools. Experience in Malaysia and Germany, plus four machine learning and data projects.'

export const metadata = {
  metadataBase: new URL('https://portfolio-adhamarif.vercel.app'),
  title: { default: title, template: '%s | Adham Arif' },
  description,
  openGraph: { siteName: 'Adham Arif', type: 'website', title, description, images: ['/images/share.png'] },
  twitter: { card: 'summary_large_image' }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="wrap">
            <a className="brand" href="/">Adham Arif</a>
            <nav aria-label="Main">
              <a href="/#projects">Projects</a>
              <a href="/#experience">Experience</a>
              <a href="/#about">About</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer id="contact" className="contact">
          <div className="wrap">
            <div>
              <h2>Let&apos;s talk data and AI</h2>
              <p>Message me on LinkedIn, or read my CV first.</p>
            </div>
            <div className="actions">
              <a className="button dark" href="https://www.linkedin.com/in/adham-arif/">Message on LinkedIn</a>
              <a className="button outline" href="/adham-arif-cv.pdf">View CV (PDF)</a>
              <a className="button outline" href="https://github.com/adhamarif">GitHub</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
