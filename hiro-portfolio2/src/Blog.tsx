import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { PortableText, type PortableTextBlock } from '@portabletext/react'
import { usePost, usePosts } from './sanity'
import { Latex } from './Latex'
import { Video } from './Video'

const formatDate = (date?: string) =>
  date ? new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''

/** Isi tulisan dari Sanity, dipakai blog dan halaman proyek. */
export function RichText({ value }: { value: PortableTextBlock[] }) {
  return (
    <div className="post mt-8">
      <PortableText
        value={value}
        components={{
          types: {
            image: ({ value }) => <img src={`${value.url}?w=1200&auto=format`} alt={value.alt ?? ''} />,
            latex: ({ value, isInline }) => <Latex code={value.body} inline={isInline} />,
            video: ({ value }) => <Video url={value.url} shape={value.shape} />,
          },
        }}
      />
    </div>
  )
}

export function BlogList({ limit }: { limit?: number }) {
  const posts = usePosts()
  if (posts === undefined) return <div className="placeholder min-h-48">Loading posts…</div>
  if (posts === null) return <div className="placeholder min-h-48">Posts couldn't load. Refresh to try again.</div>
  if (!posts.length) return <div className="placeholder min-h-48">No posts yet. The first one is coming soon.</div>
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {posts.slice(0, limit).map((p) => (
        <Link key={p.slug} to={`/blog/${encodeURIComponent(p.slug)}`} className="card block p-6 transition-colors hover:border-blue">
          <p className="text-sm text-muted">{formatDate(p.date)}</p>
          <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
          {p.excerpt && <p className="mt-2 text-muted">{p.excerpt}</p>}
        </Link>
      ))}
    </div>
  )
}

export function PostPage() {
  const { slug = '' } = useParams()
  const post = usePost(slug)
  useEffect(() => { if (post) document.title = post.title }, [post])
  return (
    <main className="mx-auto min-h-svh max-w-2xl px-5 pt-28 pb-16">
      <Link to="/blog" className="pill">← All posts</Link>
      {post === undefined && <p className="mt-10 text-muted">Loading post…</p>}
      {post === null && <p className="mt-10 text-muted">This post couldn't be found or loaded.</p>}
      {post && (
        <article className="mt-10">
          <h1 className="text-4xl font-bold md:text-5xl">{post.title}</h1>
          <p className="mt-3 text-sm text-muted">{formatDate(post.date)}</p>
          <RichText value={post.body ?? []} />
        </article>
      )}
    </main>
  )
}
