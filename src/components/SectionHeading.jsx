export default function SectionHeading({ children, className = '' }) {
  return (
    <div className={`section-heading ${className}`.trim()}>
      <h2>{children}</h2>
      <span className="section-heading__rule" aria-hidden="true" />
    </div>
  )
}
