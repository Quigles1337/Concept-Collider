import './BlendHero.css'

function BlendHero({ blend }) {
  return (
    <section className="blend-hero">
      <div className="blend-hero-content">
        <h2 className="blend-name">{blend.name}</h2>
        <p className="blend-description">{blend.description}</p>

        <div className="blend-meta">
          <div className="blend-properties">
            <h4>Properties</h4>
            <ul>
              {blend.properties.map((prop, i) => (
                <li key={i}>{prop}</li>
              ))}
            </ul>
          </div>

          <div className="blend-dynamics">
            <h4>Dynamics</h4>
            <ul>
              {blend.dynamics.map((dyn, i) => (
                <li key={i}>{dyn}</li>
              ))}
            </ul>
          </div>
        </div>

        {blend.paradoxes && blend.paradoxes.length > 0 && (
          <div className="blend-paradoxes">
            <h4>Paradoxes</h4>
            <ul>
              {blend.paradoxes.map((paradox, i) => (
                <li key={i}>{paradox}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

export default BlendHero
