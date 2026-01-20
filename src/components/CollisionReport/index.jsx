import { useState } from 'react'
import BlendHero from './BlendHero'
import MappingDiagram from './MappingDiagram'
import FieldGuide from './FieldGuide'
import BlendRules from './BlendRules'
import Scenes from './Scenes'
import Reflections from './Reflections'
import Variations from './Variations'
import './CollisionReport.css'

function CollisionReport({ result, blendBalance, onBlendBalanceChange, onReset, onNewCollision }) {
  const [activeSection, setActiveSection] = useState('all')

  const sections = [
    { id: 'all', label: 'All' },
    { id: 'blend', label: 'The Blend' },
    { id: 'mapping', label: 'Mappings' },
    { id: 'entities', label: 'Field Guide' },
    { id: 'rules', label: 'Laws' },
    { id: 'scenes', label: 'Scenes' },
    { id: 'reflections', label: 'Reflections' }
  ]

  const shouldShow = (sectionId) => activeSection === 'all' || activeSection === sectionId

  return (
    <div className="collision-report">
      <header className="report-header">
        <button className="back-button" onClick={onReset}>
          ← New Collision
        </button>
        <div className="collision-title">
          <span className="concept-badge">{result.conceptA.name}</span>
          <span className="collision-symbol">⚡</span>
          <span className="concept-badge">{result.conceptB.name}</span>
        </div>
      </header>

      <nav className="section-nav">
        {sections.map(section => (
          <button
            key={section.id}
            className={`section-tab ${activeSection === section.id ? 'active' : ''}`}
            onClick={() => setActiveSection(section.id)}
          >
            {section.label}
          </button>
        ))}
      </nav>

      <div className="report-content">
        {shouldShow('blend') && (
          <BlendHero blend={result.blend} />
        )}

        {shouldShow('mapping') && (
          <MappingDiagram
            conceptA={result.conceptA}
            conceptB={result.conceptB}
            mappings={result.mappings}
          />
        )}

        {shouldShow('entities') && (
          <FieldGuide entities={result.entities} />
        )}

        {shouldShow('rules') && (
          <BlendRules rules={result.rules} blendName={result.blend.name} />
        )}

        {shouldShow('scenes') && (
          <Scenes scenes={result.scenes} />
        )}

        {shouldShow('reflections') && (
          <Reflections
            reflections={result.reflections}
            conceptA={result.conceptA.name}
            conceptB={result.conceptB.name}
          />
        )}

        <Variations
          conceptA={result.conceptA.name}
          conceptB={result.conceptB.name}
          blendBalance={blendBalance}
          onBlendBalanceChange={onBlendBalanceChange}
          onNewCollision={onNewCollision}
        />
      </div>
    </div>
  )
}

export default CollisionReport
