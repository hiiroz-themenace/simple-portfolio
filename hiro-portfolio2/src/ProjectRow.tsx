import { useState } from 'react'
import { Link } from 'react-router'
import type { ProjectItem } from './sanity'

export function ProjectRow({ p }: { p: ProjectItem }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="grid gap-6 border-t border-line py-10 md:grid-cols-2 md:gap-12">
      <div>
        {p.image ? (
          <img src={p.image} alt={`${p.name} preview`} className="aspect-video w-full rounded-2xl object-cover" />
        ) : (
          <div className="placeholder aspect-video">{p.name} mockup goes here</div>
        )}
      </div>
      <div>
        <h3 className="text-2xl font-semibold md:text-3xl"><Link to={`/projects/${p.slug}`}>{p.name}</Link></h3>
        <p className="mt-1 text-sm text-muted">{p.context}</p>
        <p className="text-sm font-medium text-blue">{p.role}</p>
        <p className="mt-4">{p.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
        <div className="mt-5 flex flex-wrap gap-6 text-sm font-semibold">
          <Link to={`/projects/${p.slug}`} className="text-blue">Read case study</Link>
          <button aria-expanded={open} onClick={() => setOpen(!open)}>
            <span className="mr-2 text-blue">{open ? '×' : '+'}</span>{open ? 'Hide highlights' : 'Show highlights'}
          </button>
          {p.link && <a href={p.link} target="_blank" rel="noreferrer">View project ↗</a>}
        </div>
        {open && <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-blue">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>}
      </div>
    </article>
  )
}
