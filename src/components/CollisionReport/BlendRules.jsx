import './BlendRules.css'

function BlendRules({ rules, blendName }) {
  return (
    <section className="blend-rules">
      <h3 className="section-title">Laws of {blendName}</h3>
      <p className="section-subtitle">
        The operating principles of this blended world
      </p>

      <div className="rules-list">
        {rules.map((rule, i) => (
          <div key={i} className="rule-item">
            <span className="rule-number">{i + 1}</span>
            <p className="rule-text">{rule}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default BlendRules
