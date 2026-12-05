import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type Props = { children: ReactNode; className?: string; delay?: number }

/** Card yang muncul saat di-scroll dan terangkat saat di-hover. */
export function MotionCard({ children, className, delay = 0 }: Props) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, delay } }}
      viewport={{ once: false, amount: 0.2 }}
      whileHover={reduce ? undefined : { y: -8, scale: 1.02, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
    >
      {children}
    </motion.div>
  )
}
