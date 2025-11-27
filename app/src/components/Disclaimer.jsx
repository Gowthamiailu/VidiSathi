export default function Disclaimer() {
  const text = '⚠ Informational tool only, not a substitute for legal advice. In emergencies, contact local authorities.'
  return (
    <div className="disclaimer">
      <div className="disclaimer-track" aria-label="Legal disclaimer scrolling text">
        <span className="disclaimer-item">{text}</span>
        <span className="disclaimer-item" aria-hidden="true">{text}</span>
      </div>
    </div>
  )
} 