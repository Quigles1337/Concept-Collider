import './Reflections.css'

function Reflections({ reflections, conceptA, conceptB }) {
  return (
    <section className="reflections-section">
      <h3 className="section-title">Reflections</h3>
      <p className="section-subtitle">
        What this collision reveals
      </p>

      <div className="reflections-grid">
        <div className="reflection-card">
          <h4>About {conceptA}</h4>
          <p>{reflections.aboutA}</p>
        </div>

        <div className="reflection-card">
          <h4>About {conceptB}</h4>
          <p>{reflections.aboutB}</p>
        </div>
      </div>

      <div className="new-questions">
        <h4>New Questions</h4>
        <ul>
          {reflections.newQuestions.map((question, i) => (
            <li key={i}>{question}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Reflections
