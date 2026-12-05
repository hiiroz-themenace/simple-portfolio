import { useEffect, useState } from 'react'
import { createClient } from '@sanity/client'
import type { PortableTextBlock } from '@portabletext/react'
import { projects as localProjects, type Project } from './data'

const client = createClient({
  projectId: 'yc4po2e5',
  dataset: 'production',
  apiVersion: '2026-03-01',
  useCdn: true,
})

export type ProjectItem = Project & { slug: string; body?: PortableTextBlock[] }

const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const projectsQuery = `*[_type == "project"] | order(order asc, _createdAt asc) {
  "slug": slug.current,
  body[]{ ..., _type == "image" => { "url": asset->url } },
  "name": coalesce(name, ""),
  "context": coalesce(context, ""),
  "role": coalesce(role, ""),
  "summary": coalesce(summary, ""),
  "highlights": coalesce(highlights, []),
  "tags": coalesce(tags, []),
  "image": image.asset->url + "?w=1200&auto=format",
  link
}`

export type PostPreview = { title: string; slug: string; date?: string; excerpt?: string }
export type Post = PostPreview & { body?: PortableTextBlock[] }

const postFields = `title, "slug": slug.current, "date": publishedAt, excerpt`
const postsQuery = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) { ${postFields} }`
const postQuery = `*[_type == "post" && slug.current == $slug][0] { ${postFields},
  body[]{ ..., _type == "image" => { "url": asset->url } }
}`

// hasil disimpan supaya pindah halaman tidak memuat ulang
const cache = new Map<string, unknown>()

/** undefined = masih memuat, null = gagal */
function useQuery<T>(query: string, params: Record<string, string> = {}) {
  const key = JSON.stringify(params)
  const id = query + key
  const [state, setState] = useState<{ id: string; data: T | null }>()
  useEffect(() => {
    if (cache.has(id)) return
    let alive = true
    client.fetch<T>(query, JSON.parse(key))
      .then((data) => { cache.set(id, data); if (alive) setState({ id, data }) })
      .catch((error) => { console.error('Sanity:', error); if (alive) setState({ id, data: null }) })
    return () => { alive = false }
  }, [query, key, id])
  if (cache.has(id)) return cache.get(id) as T
  return state?.id === id ? state.data : undefined
}

/** Proyek dari Sanity. Kalau gagal atau masih kosong, pakai data.ts. */
export function useProjects(): ProjectItem[] | undefined {
  const data = useQuery<(Project & { slug?: string; body?: PortableTextBlock[] })[]>(projectsQuery)
  if (data === undefined) return undefined
  const list: (Project & { slug?: string; body?: PortableTextBlock[] })[] = data?.length ? data : localProjects
  // kalau slug belum diisi di Sanity, dibuat otomatis dari nama
  return list.map((p) => ({ ...p, slug: p.slug || slugify(p.name) }))
}

export const usePosts = () => useQuery<PostPreview[]>(postsQuery)
export const usePost = (slug: string) => useQuery<Post | null>(postQuery, { slug })
