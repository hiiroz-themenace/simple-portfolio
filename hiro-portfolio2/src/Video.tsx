export function Video({ url = '', shape = '' }: { url?: string; shape?: string }) {
  const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/)
  const youtube = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/))([\w-]{11})/)
  const src = drive
    ? `https://drive.google.com/file/d/${drive[1]}/preview`
    : youtube
      ? `https://www.youtube.com/embed/${youtube[1]}`
      : null
  if (!src) return null
  const ratio = shape.startsWith('Vertical')
  ? 'aspect-[9/16] mx-auto max-w-sm'
  : shape === 'Square'
    ? 'aspect-square'
    : shape.startsWith('Standard')
      ? 'aspect-[4/3]'
      : 'aspect-video'
  return (
    <iframe
      src={src}
      title="Video"
      allow="fullscreen; encrypted-media; picture-in-picture"
      allowFullScreen
      className={`${ratio} block w-full rounded-2xl`}
    />
  )
}