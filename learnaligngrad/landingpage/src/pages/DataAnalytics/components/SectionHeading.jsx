export default function SectionHeading({ eyebrow, title, subtitle, className = '' }) {
  return (
    <div className={className}>
      {eyebrow ? <p className="da-kicker">{eyebrow}</p> : null}
      <h2 className="da-h2">{title}</h2>
      {subtitle ? <p className="da-body">{subtitle}</p> : null}
    </div>
  )
}
