import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'

export default function CountUp({ value, suffix = '', prefix = '', duration = 1.4, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, { duration: duration * 1000, bounce: 0 })
  const numeric = Number.parseFloat(value)
  const isNumeric = !Number.isNaN(numeric)

  useEffect(() => {
    if (inView && isNumeric) {
      motionValue.set(numeric)
    }
  }, [inView, isNumeric, motionValue, numeric])

  useEffect(() => {
    if (!isNumeric) return undefined
    const unsubscribe = spring.on('change', (latest) => {
      if (ref.current) {
        const rounded = Number.isInteger(numeric) ? Math.round(latest) : latest.toFixed(1)
        ref.current.textContent = `${prefix}${rounded}${suffix}`
      }
    })
    return unsubscribe
  }, [spring, prefix, suffix, isNumeric, numeric])

  if (!isNumeric) {
    return (
      <span className={className}>
        {prefix}
        {value}
        {suffix}
      </span>
    )
  }

  return (
    <motion.span ref={ref} className={className}>
      {prefix}0{suffix}
    </motion.span>
  )
}
