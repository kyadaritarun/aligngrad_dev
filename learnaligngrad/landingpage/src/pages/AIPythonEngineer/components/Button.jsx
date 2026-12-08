import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const variants = {
  primary:
    'btn-primary text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.55)] hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(37,99,235,0.6)] active:translate-y-0 active:shadow-[0_8px_18px_-8px_rgba(37,99,235,0.45)]',
  secondary:
    'bg-white text-ink border border-line shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-brand-300 hover:bg-brand-50/80 hover:text-brand-800 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_rgba(37,99,235,0.28)] active:translate-y-0',
  dark: 'bg-ink text-white shadow-[0_10px_24px_-8px_rgba(12,27,26,0.45)] hover:bg-slate-900 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(12,27,26,0.5)] active:translate-y-0',
  light:
    'bg-white text-brand-700 shadow-[0_10px_24px_-10px_rgba(15,23,42,0.25)] hover:bg-brand-50 hover:text-brand-800 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-12px_rgba(15,23,42,0.3)] active:translate-y-0',
  ghost: 'bg-transparent text-ink hover:text-brand-700 hover:bg-brand-50/60',
}

const baseClass =
  'group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-tight transition-all duration-300 ease-out disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none'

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
  const classes = `${baseClass} ${variants[variant]} ${className}`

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
