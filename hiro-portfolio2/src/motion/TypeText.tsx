import { useEffect, useState } from 'react'

/** Mengetik teks huruf per huruf, menghapusnya, lalu mengulang. */
export function TypeText({ text, className = '' }: { text: string; className?: string }) {
  const [count, setCount] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(text.length)
      return
    }
    const full = !deleting && count === text.length
    const empty = deleting && count === 0
    const delay = full ? 1800 : empty ? 500 : deleting ? 90 : 180
    const timer = setTimeout(() => {
      if (full) setDeleting(true)
      else if (empty) setDeleting(false)
      else setCount(count + (deleting ? -1 : 1))
    }, delay)
    return () => clearTimeout(timer)
  }, [count, deleting, text])

  return (
    <span className={`inline-grid ${className}`}>
      <span className="sr-only">{text}</span>
      {/* teks transparan menjaga lebar supaya kotaknya tidak goyang */}
      <span className="invisible [grid-area:1/1]" aria-hidden>{text}</span>
      <span className="whitespace-nowrap [grid-area:1/1]" aria-hidden>
        {text.slice(0, count)}
        <span className="relative">
          <span className="absolute top-[0.1em] left-1 h-[0.8em] w-[3px] animate-pulse bg-current" />
        </span>
      </span>
    </span>
  )
}
