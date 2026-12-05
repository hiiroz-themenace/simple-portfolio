import { useEffect, useState, type ReactNode } from 'react'
import { about, email, experience, links, marquee, toolGroups } from './data'
import { Cursor, Magnetic } from './effects'
import { MotionCard } from './motion/MotionCard'
import { SplitTitle } from './motion/SplitTitle'
import { jumpToTop, scrollToId, useSmoothScroll } from './motion/useSmoothScroll'
import { TypeText } from './motion/TypeText'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'
import { BlogList, PostPage } from './Blog'
import { BlogPage, NotFound, ProjectPage, ProjectsPage } from './pages'
import { ProjectRow } from './ProjectRow'
import { usePosts, useProjects } from './sanity'

const nav = [['about', 'About'], ['project', 'Project'], ['experience', 'Experience'], ['blog', 'Blog'], ['contact', 'Contact']]

// menu ini membuka halaman sendiri, sisanya scroll di halaman utama
const pages: Record<string, string> = { project: '/projects', blog: '/blog' }

function NavLink({ id, children, className, onGo }: { id: string; children: ReactNode; className?: string; onGo?: () => void }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  return (
    <a
      href={`/#${id}`}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        onGo?.()
        if (pathname === '/') scrollToId(id)
        else navigate('/', { state: { section: id } })
      }}
    >
      {children}
    </a>
  )
}

function Navbar() {
  const [active, setActive] = useState('')
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    const update = () => {
      setScrolled(scrollY > 40)
      const max = document.documentElement.scrollHeight - innerHeight
      setProgress(max > 0 ? scrollY / max : 0)
      let current = ''
      for (const [id] of nav) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) current = id
      }
      if (max > 0 && scrollY >= max - 2) current = 'contact'
      if (pathname.startsWith('/projects')) current = 'project'
      if (pathname.startsWith('/blog')) current = 'blog'
      setActive(current)
    }
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [pathname])
  const items = nav.map(([id, label]) => {
    const className = `nav-link ${active === id ? 'is-active' : ''}`
    return pages[id]
      ? <Link key={id} to={pages[id]} onClick={() => setOpen(false)} className={className}>{label}</Link>
      : <NavLink key={id} id={id} onGo={() => setOpen(false)} className={className}>{label}</NavLink>
  })
  return (
    <header className={`nav-wrap ${scrolled || open ? '' : 'is-top'}`}>
      <nav className="nav-shell" aria-label="Main">
        <div className="flex h-14 items-center justify-between px-6">
          <NavLink id="top" className="text-lg font-bold" onGo={() => setOpen(false)}>Fakhiroh Pannyiwi<span className="text-[#D1EFB5]">.</span></NavLink>
          <div className="hidden gap-8 md:flex">{items}</div>
          <button className="text-sm font-medium md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        </div>
        {open && <div className="flex flex-col items-start gap-4 px-6 pb-5 md:hidden">{items}</div>}
        <div className="h-0.5 origin-left bg-blue" style={{ transform: `scaleX(${progress})` }} />
      </nav>
    </header>
  )
}

function Section({ id, light, bold, children }: { id: string; bold: string; light: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-24 px-5 py-20 md:py-28">
      <SplitTitle className="mb-10 text-4xl leading-tight md:text-6xl"><span className="font-bold">{bold}</span> <span className="font-normal text-muted">{light}</span></SplitTitle>
      {children}
    </section>
  )
}

function Marquee() {
  return (
    <div className="marquee space-y-3 overflow-hidden py-6" aria-hidden>
      {marquee.map((row, i) => (
        <div key={i} className={`track ${i ? 'reverse' : ''}`}>
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0">
              {[...row, ...row].map((tool, n) => (
                <span key={n} className="flex items-center whitespace-nowrap text-2xl font-bold md:text-4xl">
                  {tool}<span className="mx-6 text-base text-[#D1EFB5]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}

/** Bagian yang sama di semua halaman. */
function Layout() {
  useSmoothScroll()
  const { pathname } = useLocation()
  useEffect(() => {
    jumpToTop()
    document.title = 'Fakhiroh Pannyiwi'
  }, [pathname])
  return (
    <>
      <Cursor />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<PostPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

function Home() {
  const projects = useProjects()
  const posts = usePosts()
  const { state, search } = useLocation()
  const navigate = useNavigate()
  const ready = projects !== undefined && posts !== undefined
  const section: string | undefined = state?.section
  const oldPost = new URLSearchParams(search).get('post')

  // datang dari halaman lain: scroll ke bagian yang diklik setelah konten siap
  useEffect(() => {
    if (!section || !ready) return
    const timer = setTimeout(() => {
      scrollToId(section)
      navigate('/', { replace: true, state: null })
    }, 150)
    return () => clearTimeout(timer)
  }, [section, ready, navigate])

  // link lama (?post=...) diarahkan ke alamat baru
  if (oldPost) return <Navigate to={`/blog/${encodeURIComponent(oldPost)}`} replace />

  return (
      <main>
        <div className="relative isolate">
          <img
            src="/hiro-bg.webp"
            alt=""
            className="hero-bg absolute inset-0 -z-10 h-full w-full object-cover opacity-20 [mask-image:linear-gradient(to_bottom,black_40%,transparent_95%)]"
          />
          <div id="top" className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-5 pt-20">
            {/* The name sits in a design-tool selection frame */}
            <div className="frame self-start">
              <h1 className="text-[clamp(3rem,12.5vw,8.5rem)] leading-[0.95] font-bold tracking-tight">Hi I'm <TypeText text="Hiro" className="font-nyght italic font-medium" /></h1>
              <i /><i /><i /><i />
              <span className="frame-tag">𐔌՞. .՞𐦯</span>
            </div>
            <p className="mt-16 max-w-xl text-lg text-muted">Informatics Engineering student who designs and builds interactive, user-friendly digital experiences.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <NavLink id="project" className="pill pill-solid">See my projects</NavLink>
              <NavLink id="contact" className="pill">Contact me</NavLink>
            </div>
          </div>
        </div>

        <Section id="about" bold="About" light="me">
          <p className="max-w-3xl text-xl leading-relaxed md:text-2xl">{about}</p>
          <h3 className="mt-20 text-2xl font-bold md:text-3xl">My <span className="font-normal text-muted">Toolkit</span></h3>
          <Marquee />
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {toolGroups.map((g) => (
              <MotionCard key={g.title} className="card p-5">
                <h4 className="mb-3 font-semibold text-blue">{g.title}</h4>
                <ul className="flex flex-wrap gap-2">{g.items.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
              </MotionCard>
            ))}
          </div>
        </Section>

        <Section id="project" bold="Selected" light="projects">
          {projects
            ? projects.slice(0, 2).map((p) => <MotionCard key={p.slug}><ProjectRow p={p} /></MotionCard>)
            : <div className="placeholder min-h-48">Loading projects…</div>}
          <Link to="/projects" className="pill mt-6">See all projects</Link>
        </Section>

        <Section id="experience" bold="Where I've" light="contributed">
          <ol className="ml-1 border-l border-line">
            {experience.map((x) => (
              <li key={x.org} className="relative pb-10 pl-8 last:pb-0">
                <span className="absolute top-2.5 -left-[5px] size-2.5 rounded-full bg-blue" />
                <h3 className="text-xl font-semibold md:text-2xl">{x.org}</h3>
                <p className="text-muted">{x.role}</p>
              </li>
            ))}
          </ol>
          <div className="placeholder mt-12 min-h-32">A short description about your experience goes here.</div>
        </Section>

        <Section id="blog" bold="Blog" light="and notes">
          <BlogList limit={1} />
          <Link to="/blog" className="pill mt-6">See all posts</Link>
        </Section>

        <section id="contact" className="relative overflow-hidden">
          <div className="relative mx-auto max-w-5xl px-5 pt-28 pb-10">
            <SplitTitle className="text-[clamp(2.75rem,10vw,7rem)] leading-none font-bold uppercase">Done and<span className="block text-blue">Dusted.</span></SplitTitle>
            <p className="mt-6 text-lg">Open to collaboration on design and web projects.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {links.map((l) => (
                <Magnetic key={l.label} href={l.href} className="pill" {...(l.href.startsWith('mailto') ? {} : { target: '_blank', rel: 'noreferrer' })}>
                  {l.label} ↗
                </Magnetic>
              ))}
            </div>
            <p className="mt-4 text-sm break-all text-muted">{email}</p>
            <footer className="mt-24 flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-sm text-muted">
              <span>© {new Date().getFullYear()} Fakhiroh Pannyiwi</span>
              <NavLink id="top">Back to top</NavLink>
            </footer>
          </div>
        </section>
      </main>
  )
}
