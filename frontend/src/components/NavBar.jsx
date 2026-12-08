import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function NavBar() {
  const { customer, role, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="nav-bar">
      <Link className="brand" to="/my-parcels" aria-label="SwiftParcel home">
        <span className="brand-mark">S</span>
        <span>SwiftParcel</span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        <Link to="/book">Book Parcel</Link>
        <Link to="/my-parcels">My Parcels</Link>
        {role === 'agent' && <Link to="/agent">Agent Panel</Link>}
      </nav>
      <div className="nav-account">
        <span className="user-label">{customer?.name}</span>
        <button className="button button-quiet" type="button" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  )
}

export default NavBar
