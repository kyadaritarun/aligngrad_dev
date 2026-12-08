import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]
const duration = 0.42

const item = {
  hidden: ({ y = 14, x = 0, scale = 1 }) => ({
    opacity: 0,
    y,
    x,
    scale,
  }),
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
  },
}

function MotionTag({ as = 'div', reduce, className, children, ...props }) {
  const Component = motion[as] || motion.div
  if (reduce) {
    const Tag = as
    const {
      custom,
      variants,
      initial,
      animate,
      whileInView,
      viewport,
      transition,
      ...html
    } = props
    return (
      <Tag className={className} {...html}>
        {children}
      </Tag>
    )
  }
  return (
    <Component className={className} {...props}>
      {children}
    </Component>
  )
}

export function FadeIn({
  children,
  className = '',
  delay = 0,
  y = 14,
  x = 0,
  scale = 1,
  amount = 0.16,
  once = true,
  as = 'div',
  inView = true,
  ...rest
}) {
  const reduce = useReducedMotion()

  return (
    <MotionTag
      as={as}
      reduce={reduce}
      className={className}
      custom={{ y, x, scale }}
      variants={item}
      initial="hidden"
      animate={inView ? undefined : 'visible'}
      whileInView={inView ? 'visible' : undefined}
      viewport={inView ? { once, amount, margin: '0px 0px -36px 0px' } : undefined}
      transition={{ duration, ease, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

export function FadeInGroup({
  children,
  className = '',
  stagger = 0.055,
  delay = 0.04,
  amount = 0.12,
  as = 'div',
}) {
  const reduce = useReducedMotion()

  return (
    <MotionTag
      as={as}
      reduce={reduce}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount, margin: '0px 0px -28px 0px' }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
    >
      {children}
    </MotionTag>
  )
}

export function FadeInItem({ children, className = '', y = 14, x = 0, scale = 1, as = 'div' }) {
  const reduce = useReducedMotion()

  return (
    <MotionTag
      as={as}
      reduce={reduce}
      className={className}
      custom={{ y, x, scale }}
      variants={item}
      transition={{ duration, ease }}
    >
      {children}
    </MotionTag>
  )
}

export default FadeIn
