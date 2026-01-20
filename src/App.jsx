import { useState } from 'react'
import ConceptInput from './components/ConceptInput'
import CollisionButton from './components/CollisionButton'
import CollisionReport from './components/CollisionReport'
import { collideConceptsMock } from './services/collisionService'
import './App.css'

function App() {
  const [conceptA, setConceptA] = useState('')
  const [conceptB, setConceptB] = useState('')
  const [isColliding, setIsColliding] = useState(false)
  const [result, setResult] = useState(null)
  const [blendBalance, setBlendBalance] = useState(0.5)

  const handleCollide = async () => {
    if (!conceptA.trim() || !conceptB.trim()) return

    setIsColliding(true)
    setResult(null)

    // Simulate the collision process with staged reveals
    await new Promise(resolve => setTimeout(resolve, 2000))

    const collisionResult = await collideConceptsMock(conceptA.trim(), conceptB.trim())
    setResult(collisionResult)
    setIsColliding(false)
  }

  const handleReset = () => {
    setResult(null)
    setConceptA('')
    setConceptB('')
    setBlendBalance(0.5)
  }

  const handleNewCollision = (newConceptA, newConceptB) => {
    setConceptA(newConceptA)
    setConceptB(newConceptB)
    setResult(null)
    setTimeout(() => handleCollide(), 100)
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">
          <span className="title-icon">⚛</span>
          Concept Collider
        </h1>
        <p className="subtitle">
          Smash two ideas together. See what emerges.
        </p>
      </header>

      {!result && (
        <main className="main">
          <div className="input-container">
            <ConceptInput
              label="Concept A"
              value={conceptA}
              onChange={setConceptA}
              placeholder="forest"
              disabled={isColliding}
            />

            <div className="collision-zone">
              <CollisionButton
                onClick={handleCollide}
                isColliding={isColliding}
                disabled={!conceptA.trim() || !conceptB.trim()}
              />
            </div>

            <ConceptInput
              label="Concept B"
              value={conceptB}
              onChange={setConceptB}
              placeholder="library"
              disabled={isColliding}
            />
          </div>

          <div className="suggestions">
            <p>Try these collisions:</p>
            <div className="suggestion-chips">
              {[
                ['ocean', 'memory'],
                ['music', 'architecture'],
                ['code', 'gardening'],
                ['time', 'river'],
                ['language', 'virus'],
                ['silence', 'color']
              ].map(([a, b]) => (
                <button
                  key={`${a}-${b}`}
                  className="suggestion-chip"
                  onClick={() => {
                    setConceptA(a)
                    setConceptB(b)
                  }}
                  disabled={isColliding}
                >
                  {a} + {b}
                </button>
              ))}
            </div>
          </div>
        </main>
      )}

      {isColliding && (
        <div className="collision-animation">
          <div className="particle particle-a">{conceptA}</div>
          <div className="collision-flash"></div>
          <div className="particle particle-b">{conceptB}</div>
          <p className="collision-status">Extracting structures...</p>
        </div>
      )}

      {result && (
        <CollisionReport
          result={result}
          blendBalance={blendBalance}
          onBlendBalanceChange={setBlendBalance}
          onReset={handleReset}
          onNewCollision={handleNewCollision}
        />
      )}
    </div>
  )
}

export default App
