import katex from 'katex'
import 'katex/dist/katex.min.css'

/** Menampilkan rumus LaTeX, di dalam kalimat atau sebagai blok sendiri. */
export function Latex({ code = '', inline }: { code?: string; inline: boolean }) {
  const html = katex.renderToString(code, { displayMode: !inline, throwOnError: false })
  const Tag = inline ? 'span' : 'div'
  return <Tag className={inline ? undefined : 'overflow-x-auto overflow-y-hidden py-1'} dangerouslySetInnerHTML={{ __html: html }} />
}
