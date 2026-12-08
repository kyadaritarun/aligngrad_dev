/** Thin wrapper for Google Material Symbols Outlined */
export default function Icon({ name, className = '', filled = false, size, ...rest }) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{
        fontSize: size || undefined,
        fontVariationSettings: filled ? "'FILL' 1" : undefined,
      }}
      {...rest}
    >
      {name}
    </span>
  )
}
