import "./Card.css";

const Card = ({image, textTitle}) => {
  
  return (
    <div className="card_container">
        <img src={image} />
        <div className="card_title">{textTitle}</div>
    </div>
  )
}

export default Card