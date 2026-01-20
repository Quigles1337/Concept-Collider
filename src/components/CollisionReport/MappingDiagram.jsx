import { useState } from 'react'
import './MappingDiagram.css'

function MappingDiagram({ conceptA, conceptB, mappings }) {
  const [hoveredMapping, setHoveredMapping] = useState(null)

  return (
    <section className="mapping-section">
      <h3 className="section-title">Structural Mappings</h3>
      <p className="section-subtitle">
        How elements of {conceptA.name} correspond to elements of {conceptB.name}
      </p>

      <div className="mapping-diagram">
        <div className="mapping-column concept-a-column">
          <h4 className="column-header">{conceptA.name}</h4>
          {mappings.map((mapping, i) => (
            <div
              key={i}
              className={`mapping-item ${hoveredMapping === i ? 'highlighted' : ''}`}
              onMouseEnter={() => setHoveredMapping(i)}
              onMouseLeave={() => setHoveredMapping(null)}
            >
              {mapping.from}
            </div>
          ))}
        </div>

        <div className="mapping-lines">
          <svg viewBox="0 0 200 400" preserveAspectRatio="none">
            {mappings.map((mapping, i) => {
              const y = 30 + (i * 50)
              const isHovered = hoveredMapping === i
              return (
                <g key={i}>
                  <line
                    x1="0"
                    y1={y}
                    x2="200"
                    y2={y}
                    className={`mapping-line ${isHovered ? 'highlighted' : ''}`}
                    style={{
                      strokeWidth: isHovered ? 3 : 1.5,
                      opacity: mapping.tension > 0.3 ? 0.6 : 1
                    }}
                  />
                  {isHovered && (
                    <text
                      x="100"
                      y={y - 8}
                      className="mapping-label"
                      textAnchor="middle"
                    >
                      {mapping.relationship}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
        </div>

        <div className="mapping-column concept-b-column">
          <h4 className="column-header">{conceptB.name}</h4>
          {mappings.map((mapping, i) => (
            <div
              key={i}
              className={`mapping-item ${hoveredMapping === i ? 'highlighted' : ''}`}
              onMouseEnter={() => setHoveredMapping(i)}
              onMouseLeave={() => setHoveredMapping(null)}
            >
              {mapping.to}
            </div>
          ))}
        </div>
      </div>

      <div className="mapping-table">
        <table>
          <thead>
            <tr>
              <th>{conceptA.name}</th>
              <th>Relationship</th>
              <th>{conceptB.name}</th>
              <th>Tension</th>
            </tr>
          </thead>
          <tbody>
            {mappings.map((mapping, i) => (
              <tr
                key={i}
                className={hoveredMapping === i ? 'highlighted' : ''}
                onMouseEnter={() => setHoveredMapping(i)}
                onMouseLeave={() => setHoveredMapping(null)}
              >
                <td>{mapping.from}</td>
                <td className="relationship-cell">{mapping.relationship}</td>
                <td>{mapping.to}</td>
                <td>
                  <div className="tension-bar">
                    <div
                      className="tension-fill"
                      style={{ width: `${mapping.tension * 100}%` }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default MappingDiagram
