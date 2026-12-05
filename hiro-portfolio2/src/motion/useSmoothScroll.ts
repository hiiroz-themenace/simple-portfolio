import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

/** Smooth scroll ke elemen berdasarkan id (dipakai navbar). */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) {
    lenis.resize() // tinggi halaman baru berubah, hitung ulang dulu
    lenis.scrollTo(el)
  } else el.scrollIntoView()
}

/** Langsung ke atas tanpa animasi (dipakai saat pindah halaman). */
export function jumpToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}

/** Pasang Lenis sekali di App, dan sinkronkan dengan ScrollTrigger. */
export function useSmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const instance = new Lenis()
    lenis = instance
    instance.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    // hitung ulang posisi trigger kalau tinggi halaman berubah (mis. highlights dibuka)
    const observer = new ResizeObserver(() => ScrollTrigger.refresh())
    observer.observe(document.body)
    return () => {
      observer.disconnect()
      gsap.ticker.remove(raf)
      instance.destroy()
      lenis = null
    }
  }, [])
}
