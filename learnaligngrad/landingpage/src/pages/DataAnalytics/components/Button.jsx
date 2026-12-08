import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const variants = {
  primary:
    'btn-primary text-white font-semibold shadow-[0_10px_24px_-8px_rgba(37,99,235,0.55)] hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(37,99,235,0.6)] active:translate-y-0',
  outline:
    'border border-line bg-white text-[color:var(--da-ink)] font-semibold hover:border-brand-300 hover:text-brand-700',
  secondary:
    'bg-white text-ink border border-line font-semibold hover:border-brand-300 hover:bg-brand-50/80 hover:text-brand-800',
  dark: 'bg-[color:var(--da-ink)] text-white font-semibold hover:bg-slate-900',
  light: 'bg-white text-brand-700 font-semibold hover:bg-brand-50',
  ghost: 'bg-transparent text-ink font-semibold hover:text-brand-700 hover:bg-brand-50/60',
}

const baseClass =
  'group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm tracking-tight transition-all duration-300 ease-out disabled:cursor-not-allowed disabled:opacity-60'

function ButtonInner({ children, showArrow }) {
  return (
    <>
      <span>{children}</span>
      {showArrow ? (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      ) : null}
    </>
  )
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  showArrow = false,
  type = 'button',
  to,
  href,
  ...props
}) {
  const classes = `${baseClass} ${variants[variant] || variants.primary} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        <ButtonInner showArrow={showArrow}>{children}</ButtonInner>
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        <ButtonInner showArrow={showArrow}>{children}</ButtonInner>
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      <ButtonInner showArrow={showArrow}>{children}</ButtonInner>
    </button>
  )
}
