import { collisionSuggestions } from '../../data/mockCollisions'
import './Variations.css'

function Variations({ conceptA, conceptB, blendBalance, onBlendBalanceChange, onNewCollision }) {
  const suggestionsForA = collisionSuggestions[conceptA.toLowerCase()] || []
  const suggestionsForB = collisionSuggestions[conceptB.toLowerCase()] || []

  const filteredSuggestionsA = suggestionsForA.filter(s => s !== conceptB.toLowerCase())
  const filteredSuggestionsB = suggestionsForB.filter(s => s !== conceptA.toLowerCase())

  return (
    <section className="variations-section">
      <h3 className="section-title">Explore Further</h3>

      <div className="blend-balance">
        <h4>Blend Balance</h4>
        <p className="balance-description">
          Adjust the conceptual weight (affects future generations)
        </p>
        <div className="balance-slider-container">
          <span className="balance-label">{conceptA}</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={blendBalance}
            onChange={(e) => onBlendBalanceChange(parseFloat(e.target.value))}
            className="balance-slider"
          />
          <span className="balance-label">{conceptB}</span>
        </div>
        <div className="balance-indicator">
          {blendBalance < 0.4 && `More ${conceptA}-like`}
          {blendBalance >= 0.4 && blendBalance <= 0.6 && 'Balanced'}
          {blendBalance > 0.6 && `More ${conceptB}-like`}
        </div>
      </div>

      <div className="suggestions-grid">
        {filteredSuggestionsA.length > 0 && (
          <div className="suggestion-column">
            <h4>Try {conceptA} with...</h4>
            <div className="suggestion-chips">
              {filteredSuggestionsA.slice(0, 4).map(suggestion => (
                <button
                  key={suggestion}
                  className="suggestion-chip"
                  onClick={() => onNewCollision(conceptA, suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {filteredSuggestionsB.length > 0 && (
          <div className="suggestion-column">
            <h4>Try {conceptB} with...</h4>
            <div className="suggestion-chips">
              {filteredSuggestionsB.slice(0, 4).map(suggestion => (
                <button
                  key={suggestion}
                  className="suggestion-chip"
                  onClick={() => onNewCollision(conceptB, suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="random-collision">
        <button
          className="random-button"
          onClick={() => {
            const allConcepts = Object.keys(collisionSuggestions)
            const randomA = allConcepts[Math.floor(Math.random() * allConcepts.length)]
            const suggestions = collisionSuggestions[randomA]
            const randomB = suggestions[Math.floor(Math.random() * suggestions.length)]
            onNewCollision(randomA, randomB)
          }}
        >
          🎲 Random Collision
        </button>
      </div>
    </section>
  )
}

export default Variations
