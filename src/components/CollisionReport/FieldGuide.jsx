import './FieldGuide.css'

function FieldGuide({ entities }) {
  return (
    <section className="field-guide">
      <h3 className="section-title">Field Guide</h3>
      <p className="section-subtitle">
        The inhabitants and phenomena of this blended world
      </p>

      <div className="entity-grid">
        {entities.map((entity, i) => (
          <article key={i} className="entity-card">
            <div className="entity-icon">
              {getEntityIcon(entity.role)}
            </div>
            <h4 className="entity-name">{entity.name}</h4>
            <p className="entity-description">{entity.description}</p>
            <div className="entity-meta">
              <div className="entity-role">
                <span className="meta-label">Role:</span>
                <span className="meta-value">{entity.role}</span>
              </div>
              <div className="entity-origins">
                <div className="origin">
                  <span className="origin-label">From A:</span>
                  <span className="origin-value">{entity.originA}</span>
                </div>
                <div className="origin">
                  <span className="origin-label">From B:</span>
                  <span className="origin-value">{entity.originB}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function getEntityIcon(role) {
  const roleLower = role.toLowerCase()
  if (roleLower.includes('guardian') || roleLower.includes('keeper')) return '🛡️'
  if (roleLower.includes('explorer') || roleLower.includes('walker')) return '🧭'
  if (roleLower.includes('connect') || roleLower.includes('pollinator')) return '🔗'
  if (roleLower.includes('foundation') || roleLower.includes('structure')) return '🏛️'
  if (roleLower.includes('hidden') || roleLower.includes('infrastructure')) return '🕸️'
  if (roleLower.includes('emergent') || roleLower.includes('born')) return '✨'
  if (roleLower.includes('liminal') || roleLower.includes('boundary')) return '🌓'
  if (roleLower.includes('cycle') || roleLower.includes('rhythmic')) return '🔄'
  if (roleLower.includes('memory') || roleLower.includes('recall')) return '💭'
  if (roleLower.includes('potential') || roleLower.includes('waiting')) return '🌱'
  return '◈'
}

export default FieldGuide
