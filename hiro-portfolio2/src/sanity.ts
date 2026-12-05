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

const projectsQuery = `*[_type == "project"] | order(order asc, _createdAt asc) {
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

/** undefined = masih memuat, null = gagal */
function useQuery<T>(query: string, params: Record<string, string> = {}) {
  const [data, setData] = useState<T | null | undefined>(undefined)
  const key = JSON.stringify(params)
  useEffect(() => {
    let alive = true
    client.fetch<T>(query, JSON.parse(key))
      .then((result) => alive && setData(result))
      .catch((error) => { console.error('Sanity:', error); if (alive) setData(null) })
    return () => { alive = false }
  }, [query, key])
  return data
}

/** Proyek dari Sanity. Kalau gagal atau masih kosong, pakai data.ts. */
export function useProjects() {
  const data = useQuery<Project[]>(projectsQuery)
  if (data === undefined) return undefined
  return data?.length ? data : localProjects
}

export const usePosts = () => useQuery<PostPreview[]>(postsQuery)
export const usePost = (slug: string) => useQuery<Post | null>(postQuery, { slug })
