import { useEffect, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { BlogList, RichText } from './Blog'
import { MotionCard } from './motion/MotionCard'
import { SplitTitle } from './motion/SplitTitle'
import { ProjectRow } from './ProjectRow'
import { useProjects } from './sanity'

function Page({ children }: { children: ReactNode }) {
  return <main className="mx-auto min-h-svh max-w-5xl px-5 pt-28 pb-20">{children}</main>
}

function Title({ bold, light }: { bold: string; light: string }) {
  return (
    <SplitTitle className="mb-10 text-4xl leading-tight md:text-6xl">
      <span className="font-bold">{bold}</span> <span className="font-normal text-muted">{light}</span>
    </SplitTitle>
  )
}

export function ProjectsPage() {
  const projects = useProjects()
  return (
    <Page>
      <Link to="/" className="pill mb-10">← Back to home</Link>
      <Title bold="All" light="projects" />
      {projects
        ? projects.map((p) => <MotionCard key={p.slug}><ProjectRow p={p} /></MotionCard>)
        : <div className="placeholder min-h-48">Loading projects…</div>}
    </Page>
  )
}

export function ProjectPage() {
  const { slug } = useParams()
  const projects = useProjects()
  const p = projects?.find((item) => item.slug === slug)
  useEffect(() => { if (p) document.title = `${p.name} | Fakhiroh Pannyiwi` }, [p?.name])

  return (
    <Page>
      <Link to="/projects" className="pill">← All projects</Link>
      {!projects && <p className="mt-10 text-muted">Loading project…</p>}
      {projects && !p && <p className="mt-10 text-muted">This project couldn't be found.</p>}
      {p && (
        <article className="mt-10">
          <h1 className="text-4xl font-bold md:text-6xl">{p.name}</h1>
          <p className="mt-3 text-muted">{p.context}</p>
          <p className="font-medium text-blue">{p.role}</p>
          <ul className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
          {p.image && <img src={p.image} alt={`${p.name} preview`} className="mt-10 w-full rounded-2xl" />}
          <div className="mx-auto mt-10 max-w-2xl">
            <p className="text-xl leading-relaxed">{p.summary}</p>
            {p.highlights.length > 0 && (
              <>
                <h2 className="mt-10 text-2xl font-bold">What I did</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-blue">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              </>
            )}
            {p.body && <RichText value={p.body} />}
            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="pill pill-solid mt-10">View project ↗</a>}
          </div>
        </article>
      )}
    </Page>
  )
}

export function BlogPage() {
  return (
    <Page>
      <Link to="/" className="pill mb-10">← Back to home</Link>
      <Title bold="Blog" light="and notes" />
      <BlogList />
    </Page>
  )
}

export function NotFound() {
  return (
    <Page>
      <p className="mb-6 text-muted">This page doesn't exist.</p>
      <Link to="/" className="pill">Back to home</Link>
    </Page>
  )
}
