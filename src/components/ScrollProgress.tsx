import { motion, useScroll, useSpring } from 'framer-motion'

// Barra fina de progresso de scroll no topo (cor de destaque)
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500 shadow-[0_0_12px_var(--glow)]"
      style={{ scaleX }}
    />
  )
}
