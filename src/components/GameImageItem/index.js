import './index.css'

const GameImageItem = props => {
  const {imageDetails, onClickImage} = props
  const {thumbnailUrl, imageUrl} = imageDetails
  const onClickImageBtn = () => {
    onClickImage(imageUrl)
  }
  return (
    <li className="img-list-container">
      <button onClick={onClickImageBtn} className="img-btn" type="button">
        <img className="thumbnail-img" src={thumbnailUrl} alt="thumbnail" />
      </button>
    </li>
  )
}

export default GameImageItem
