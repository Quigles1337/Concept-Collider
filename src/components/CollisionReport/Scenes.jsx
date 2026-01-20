import { useState } from 'react'
import './Scenes.css'

function Scenes({ scenes }) {
  const [expandedScene, setExpandedScene] = useState(0)

  return (
    <section className="scenes-section">
      <h3 className="section-title">Scenes</h3>
      <p className="section-subtitle">
        Moments from within the blended world
      </p>

      <div className="scenes-list">
        {scenes.map((scene, i) => (
          <article
            key={i}
            className={`scene-card ${expandedScene === i ? 'expanded' : ''}`}
          >
            <header
              className="scene-header"
              onClick={() => setExpandedScene(expandedScene === i ? -1 : i)}
            >
              <h4 className="scene-title">{scene.title}</h4>
              <span className="expand-icon">{expandedScene === i ? '−' : '+'}</span>
            </header>

            <p className="scene-description">{scene.description}</p>

            {expandedScene === i && scene.sensoryDetails && (
              <div className="sensory-details">
                <h5>Sensory Experience</h5>
                <div className="sensory-grid">
                  {scene.sensoryDetails.sight && (
                    <div className="sensory-item">
                      <span className="sensory-icon">👁️</span>
                      <span className="sensory-label">Sight</span>
                      <p className="sensory-text">{scene.sensoryDetails.sight}</p>
                    </div>
                  )}
                  {scene.sensoryDetails.sound && (
                    <div className="sensory-item">
                      <span className="sensory-icon">👂</span>
                      <span className="sensory-label">Sound</span>
                      <p className="sensory-text">{scene.sensoryDetails.sound}</p>
                    </div>
                  )}
                  {scene.sensoryDetails.smell && (
                    <div className="sensory-item">
                      <span className="sensory-icon">👃</span>
                      <span className="sensory-label">Smell</span>
                      <p className="sensory-text">{scene.sensoryDetails.smell}</p>
                    </div>
                  )}
                  {scene.sensoryDetails.touch && (
                    <div className="sensory-item">
                      <span className="sensory-icon">✋</span>
                      <span className="sensory-label">Touch</span>
                      <p className="sensory-text">{scene.sensoryDetails.touch}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Scenes
