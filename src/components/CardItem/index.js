// Write your code here.
import './index.css'

const CardItem = props => {
  const {cardDetails} = props
  const {title, description, imgUrl, className} = cardDetails
  return (
    <li className={`${className} con`}>
      <div>
        <h1 className="head1">{title}</h1>
        <p>{description}</p>
        <div className="imgCon">
          <img src={imgUrl} alt={title} className="image" />
        </div>
      </div>
    </li>
  )
}

export default CardItem
