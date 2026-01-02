import './index.css'

const GameTabItem = props => {
  const {tabDetails, onChangeActiveTabId, isActive} = props
  const {tabId, displayText} = tabDetails

  const onClickTabBtn = () => {
    onChangeActiveTabId(tabId)
  }

  return (
    <li className="tab-item-container">
      <button
        onClick={onClickTabBtn}
        className={isActive ? 'active-tab-style tab-btn' : 'tab-btn'}
        type="button"
      >
        {displayText}
      </button>
    </li>
  )
}

export default GameTabItem
