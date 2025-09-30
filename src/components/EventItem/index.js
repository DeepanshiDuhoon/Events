import './index.css'

const EventItem = props => {
  const {eventDetails, onChangeActiveEvent} = props
  const {imageUrl, name, location, registrationStatus} = eventDetails

  const onClickEvent = () => {
    onChangeActiveEvent(registrationStatus)
  }
  return (
    <li className="list-container">
      <button className="button" type="button" onClick={onClickEvent}>
        <img alt="event" src={imageUrl} className="image" />
      </button>
      <p className="para">{name}</p>
      <p className="para1">{location}</p>
    </li>
  )
}

export default EventItem
