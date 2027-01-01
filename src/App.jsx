import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { projects, site } from './content.js'
import sizes from './images.json'

const BASE = import.meta.env.BASE_URL
const src = (name, ext = 'webp') => `${BASE}work/${name}.${ext}`

function LinkedIn() {
  return (
    <a className="social" href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.5 3A2.2 2.2 0 1 0 4.5 7.4 2.2 2.2 0 0 0 4.5 3ZM2.6 9h3.8v12H2.6V9Zm6.2 0h3.6v1.7c.6-1 1.9-2 3.8-2 3.9 0 4.8 2.4 4.8 5.800V21h-3.800v-5.800c0-1.500-.3-3.100-2.200-3.100-1.900 0-2.400 1.400-2.400 3V21H8.800V9Z" />
      </svg>
    </a>
  )
}

function Nav() {
  const { pathname } = useLocation()
  const onAbout = pathname === '/about'
  return (
    <>
      <Link to="/" className={onAbout ? '' : 'active'}>Work</Link>
      <Link to="/about" className={onAbout ? 'active' : ''}>About</Link>
      <LinkedIn />
    </>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={open ? 'header open' : 'header'}>
      <Link to="/" className="logo" onClick={() => setOpen(false)}>{site.name}</Link>
      <nav className="nav"><Nav /></nav>
      <button className="burger" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      {open && <nav className="menu" onClick={() => setOpen(false)}><Nav /></nav>}
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <h2>Contact~</h2>
      <a href={`mailto:${site.email}`}>{site.email}</a>
    </footer>
  )
}

function Work() {
  return (
    <main>
      <section className="hero">
        <img src={src('hero')} width="710" height="900" alt="Line drawing of a striped spaceman under a flying saucer" />
        <h1>
          I’m Kyanh, a graphic designer based in Southern California creating <b>branding, merchandise &amp; packaging</b>
        </h1>
      </section>
      <section className="grid">
        {projects.map((p, i) => (
          <Link key={p.slug} to={`/work/${p.slug}`} className="tile">
            <img src={src(`cover-${p.slug}`)} width="1288" height="860" alt="" loading={i < 2 ? 'eager' : 'lazy'} />
            <div className="tile-text">
              <h2>{p.title}</h2>
              <p>{p.subtitle}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  )
}

function About() {
  return (
    <main className="about">
      {site.portrait ? (
        <img className="portrait" src={BASE + site.portrait} alt="Portrait of Kyanh Khuong" />
      ) : (
        <div className="portrait placeholder">Photo coming soon</div>
      )}
      <div className="about-text">
        <h1>Welcome!</h1>
        <p>
          I’m Kyanh, a detail-oriented graphic designer with hands-on experience creating visual materials and completing
          custom freelance commissions. I earned my BA in Graphic Design from Cal State Fullerton, and I’ve designed shirts
          for campus clubs, client work at KV Consulting Firm, and commercial packaging for a power toothbrush.
        </p>
        <p>
          I like working with teams and clients to deliver accurate, deadline-driven design, pairing creative
          problem-solving with clear communication. Away from work, you’ll find me drawing, playing video games, and
          collecting knickknacks.
        </p>
      </div>
    </main>
  )
}

function Media({ item, title, label, eager }) {
  if (item.video) {
    const [width, height] = sizes[item.video]
    return (
      <video src={src(item.video, 'mp4')} poster={src(item.video)} width={width} height={height}
        aria-label={label} controls muted loop playsInline preload="none" />
    )
  }
  const [width, height] = sizes[item]
  return (
    <img src={src(item)} width={width} height={height} alt={`${title}, ${label}`} loading={eager ? 'eager' : 'lazy'} />
  )
}

function Project() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) return <NotFound />
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]
  let count = 0

  return (
    <main key={slug}>
      <section className="project-intro">
        <div>
          <h1>{project.title}</h1>
          <p>{project.subtitle}</p>
        </div>
        <p>{project.description}</p>
      </section>
      {project.rows.map((row, r) => (
        <section key={r} className={`row row-${row.length}`}>
          {row.map((item) => (
            <Media key={item.video ?? item} item={item} title={project.title} eager={r === 0}
              label={`${item.video ? 'video' : 'image'} ${++count}`} />
          ))}
        </section>
      ))}
      <Link to={`/work/${next.slug}`} className="next">
        <span>Next</span>
        <strong>{next.title} - {next.subtitle}</strong>
      </Link>
    </main>
  )
}

function NotFound() {
  return (
    <main className="project-intro">
      <h1>Page not found</h1>
      <p><Link to="/">Back to work</Link></p>
    </main>
  )
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const project = projects.find((p) => pathname === `/work/${p.slug}`)
    const page = pathname === '/about' ? 'About' : project?.title
    document.title = page ? `${page} — ${site.name}` : `${site.name} - PORTFOLIO`
  }, [pathname])

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Work />} />
        <Route path="/about" element={<About />} />
        <Route path="/work/:slug" element={<Project />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}
