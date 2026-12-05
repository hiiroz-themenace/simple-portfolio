import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

/** Judul <h2> yang muncul kata per kata saat masuk layar. */
export function SplitTitle({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)

  useGSAP(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const split = SplitText.create(ref.current, { type: 'words' })
    gsap.from(split.words, {
      opacity: 0,
      y: 40,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.12, // jeda antar kata
      scrollTrigger: { trigger: ref.current, start: 'top 85%', toggleActions: 'play none none reset' },
    })
    return () => split.revert()
  }, { scope: ref })

  return <h2 ref={ref} className={className}>{children}</h2>
}
