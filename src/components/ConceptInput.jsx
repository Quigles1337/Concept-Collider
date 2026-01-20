import './ConceptInput.css'

function ConceptInput({ label, value, onChange, placeholder, disabled }) {
  return (
    <div className="concept-input">
      <label className="concept-label">{label}</label>
      <input
        type="text"
        className="concept-field"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.target.blur()
          }
        }}
      />
      <div className="concept-underline"></div>
    </div>
  )
}

export default ConceptInput
