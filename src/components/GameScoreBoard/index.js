import './index.css'

const GameScoreBoard = props => {
  const {score, resetGame} = props
  const onClickResetBtn = () => {
    resetGame()
  }
  return (
    <div className="score-board-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
        alt="trophy"
        className="trophy"
      />
      <p className="score-text">YOUR SCORE</p>
      <h1 className="display-score">{score}</h1>
      <button
        onClick={onClickResetBtn}
        className="play-again-btn"
        type="button"
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
          alt="reset"
        />
        PLAY AGAIN
      </button>
    </div>
  )
}

export default GameScoreBoard
