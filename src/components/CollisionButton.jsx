import './CollisionButton.css'

function CollisionButton({ onClick, isColliding, disabled }) {
  return (
    <button
      className={`collision-button ${isColliding ? 'colliding' : ''}`}
      onClick={onClick}
      disabled={disabled || isColliding}
    >
      <span className="collision-icon">
        {isColliding ? (
          <span className="spin">◐</span>
        ) : (
          '⚡'
        )}
      </span>
      <span className="collision-text">
        {isColliding ? 'Colliding...' : 'Collide'}
      </span>
    </button>
  )
}

export default CollisionButton
