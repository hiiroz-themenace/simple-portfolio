export function Video({ url = '' }: { url?: string }) {
  const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/)
  const youtube = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/))([\w-]{11})/)
  const src = drive
    ? `https://drive.google.com/file/d/${drive[1]}/preview`
    : youtube
      ? `https://www.youtube.com/embed/${youtube[1]}`
      : null
  if (!src) return null
  return <iframe src={src} title="Video" allow="fullscreen; encrypted-media; picture-in-picture" allowFullScreen className="aspect-video w-full rounded-2xl" />
}