import { useEffect, useRef, type AnchorHTMLAttributes, type PointerEvent } from 'react'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Dot plus trailing ring. Only for mouse users; the normal cursor stays visible. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    const move = (e: globalThis.PointerEvent) => {
      const position = `${e.clientX}px ${e.clientY}px`
      if (dot.current) dot.current.style.translate = position
      if (ring.current) {
        ring.current.style.translate = position
        ring.current.classList.toggle('is-hot', !!(e.target as Element).closest('a, button'))
      }
    }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, [])
  return (
  <>
    <div ref={dot} className="cursor-dot" style={{ translate: '-100px -100px' }} aria-hidden />
    <div ref={ring} className="cursor-ring" style={{ translate: '-100px -100px' }} aria-hidden />
  </>
  )
}

/** A link that leans toward the pointer. */
export function Magnetic(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse' || calm()) return
    const el = e.currentTarget, r = el.getBoundingClientRect()
    el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.4}px`
  }
  return <a {...props} onPointerMove={move} onPointerLeave={(e) => (e.currentTarget.style.translate = '0px 0px')} />
}

/** Drifting connected dots, used behind the contact section. */
export function Constellation() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext('2d')!
    let w = 0, h = 0, frame = 0
    let dots: { x: number; y: number; vx: number; vy: number }[] = []
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      dots.forEach((a, i) => {
        if (!calm()) {
          a.x += a.vx; a.y += a.vy
          if (a.x < 0 || a.x > w) a.vx *= -1
          if (a.y < 0 || a.y > h) a.vy *= -1
        }
        ctx.fillStyle = 'rgba(125,180,255,.6)'
        ctx.fillRect(a.x, a.y, 2, 2)
        for (const b of dots.slice(i + 1)) {
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < 140) {
            ctx.strokeStyle = `rgba(125,180,255,${(1 - d / 140) * 0.22})`
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      })
      if (!calm()) frame = requestAnimationFrame(draw)
    }
    const size = () => {
      cancelAnimationFrame(frame)
      w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight
      dots = Array.from({ length: Math.min(70, Math.round((w * h) / 14000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      }))
      draw()
    }
    const ro = new ResizeObserver(size)
    ro.observe(canvas)
    return () => { ro.disconnect(); cancelAnimationFrame(frame) }
  }, [])
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />
}
