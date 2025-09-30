import './index.css'

const ActiveEventRegistrationDetails = props => {
  const {activeEventId} = props

  const renderInitialView = () => (
    <div className="initial">
      <p> Click on an event, to view its registration details</p>
    </div>
  )

  const renderYetToRegister = () => (
    <div className="yet-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-register-img.png "
        alt="yet to register"
        className="status-image"
      />
      <p>A live performance brings so much to your relationship with dance</p>
      <button className="button" type="button">
        Register Here
      </button>
    </div>
  )

  const renderRegisteredView = () => (
    <div className="reg-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png "
        alt="registered"
        className="status-image"
      />
      <h1>You have already registered for the event</h1>
    </div>
  )

  const renderRegClosed = () => (
    <div className="reg-closed">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png"
        alt="registrations closed"
        className="status-image"
      />
      <h1>Registrations Are Closed Now!</h1>
      <p>Stay tuned. WE will reopen the registrations soon!</p>
    </div>
  )

  const renderActiveView = () => {
    switch (activeEventId) {
      case 'initial':
        return renderInitialView()

      case 'YET_TO_REGISTER':
        return renderYetToRegister()

      case 'REGISTERED':
        return renderRegisteredView()

      case 'REGISTRATIONS_CLOSED':
        return renderRegClosed()

      default:
        return null
    }
  }

  return renderActiveView()
}

export default ActiveEventRegistrationDetails
