import {Component} from 'react'
import GameTabItem from '../GameTabItem'
import GameImageItem from '../GameImageItem'
import GameScoreBoard from '../GameScoreBoard'
import './index.css'

class MatchGame extends Component {
  constructor(props) {
    super(props)
    const {tabsList, imagesList} = this.props
    this.state = {
      activeTab: tabsList[0].tabId,
      displayImage: imagesList[0].imageUrl,
      timerId: null,
      seconds: 60,
      score: 0,
      isRunningGame: true,
    }
  }

  componentDidMount() {
    const id = setInterval(this.tick, 1000)
    this.setState({timerId: id})
  }

  componentWillUnmount() {
    const {timerId} = this.state
    clearInterval(timerId)
  }

  tick = () => {
    const {timerId, seconds} = this.state
    if (seconds > 0) {
      this.setState(prevState => ({seconds: prevState.seconds - 1}))
    } else {
      clearInterval(timerId)
      this.setState({isRunningGame: false})
    }
  }

  getFilteredItemsToTab = () => {
    const {imagesList} = this.props
    const {activeTab} = this.state
    const filteredImages = imagesList.filter(
      eachImage => eachImage.category === activeTab,
    )
    return filteredImages
  }

  onChangeActiveTabId = tabId => {
    this.setState({activeTab: tabId})
  }

  resetGame = () => {
    const {timerId} = this.state
    clearInterval(timerId)
    this.setState(
      {
        score: 0,
        seconds: 60,
        isRunningGame: true,
        timerId: null,
      },
      this.startTimer,
    )
  }

  startTimer = () => {
    const id = setInterval(this.tick, 1000)
    this.setState({timerId: id})
  }

  onClickImage = imageUrl => {
    const {imagesList} = this.props
    const {displayImage} = this.state

    if (displayImage === imageUrl) {
      const randomImage =
        imagesList[Math.floor(Math.random() * imagesList.length)].imageUrl
      this.setState(prevState => ({
        score: prevState.score + 1,
        displayImage: randomImage,
      }))
    } else {
      this.setState({isRunningGame: false, timerId: null, seconds: 0})
    }
  }

  render() {
    const {activeTab, displayImage, seconds, score, isRunningGame} = this.state
    const {tabsList} = this.props
    const filteredImagesDetails = this.getFilteredItemsToTab()
    return (
      <div className="bg-container">
        <ul className="nav-container">
          <li>
            <img
              src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png"
              alt="website logo"
              className="game-logo"
            />
          </li>
          <li className="score-time-container">
            <p className="score-text">Score:</p>
            <p className="score">{score}</p>
            <div className="time-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
                alt="timer"
                className="timer-img"
              />
              <p className="timer-count">{seconds} sec</p>
            </div>
          </li>
        </ul>
        {isRunningGame && (
          <div className="body-container">
            <img src={displayImage} alt="match" className="display-img" />
            <ul className="tab-list-container">
              {tabsList.map(eachTab => (
                <GameTabItem
                  onChangeActiveTabId={this.onChangeActiveTabId}
                  tabDetails={eachTab}
                  key={eachTab.tabId}
                  isActive={eachTab.tabId === activeTab}
                />
              ))}
            </ul>

            <ul className="image-list-container">
              {filteredImagesDetails.map(eachImage => (
                <GameImageItem
                  onClickImage={this.onClickImage}
                  imageDetails={eachImage}
                  key={eachImage.id}
                />
              ))}
            </ul>
          </div>
        )}
        {!isRunningGame && (
          <GameScoreBoard resetGame={this.resetGame} score={score} />
        )}
      </div>
    )
  }
}

export default MatchGame
