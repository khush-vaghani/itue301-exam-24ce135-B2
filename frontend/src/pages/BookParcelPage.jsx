import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar'
import { useAuth } from '../context/AuthContext'
import { apiRequest } from '../services/api'

function BookParcelPage() {
  const { token, logout } = useAuth()
  const navigate = useNavigate()
  const [hubs, setHubs] = useState([])
  const [originHubId, setOriginHubId] = useState('')
  const [destinationCity, setDestinationCity] = useState('')
  const [weightKg, setWeightKg] = useState('')
  const [serviceType, setServiceType] = useState('standard')
  const [loadingHubs, setLoadingHubs] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [booking, setBooking] = useState(null)
  const estimate = Math.round((50 + 20 * Number(weightKg)) * (serviceType === 'express' ? 1.5 : 1))

  useEffect(() => {
    let active = true
    apiRequest('/hubs').then((data) => { if (active) setHubs(data) }).catch((requestError) => {
      if (!active) return
      if (requestError.status === 401) { logout(); navigate('/', { replace: true }) }
      else setError(requestError.message)
    }).finally(() => { if (active) setLoadingHubs(false) })
    return () => { active = false }
  }, [logout, navigate])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(''); setBooking(null)
    const weight = Number(weightKg)
    if (!originHubId || !destinationCity.trim() || !Number.isFinite(weight) || weight < 0.1 || weight > 30) { setError('Select an origin hub, enter a destination, and use a weight from 0.1 to 30 kg.'); return }
    setSubmitting(true)
    try {
      const data = await apiRequest('/parcels', { method: 'POST', token, body: JSON.stringify({ originHubId, destinationCity: destinationCity.trim(), weightKg: weight, serviceType }) })
      setBooking(data)
    } catch (requestError) {
      if (requestError.status === 401) { logout(); navigate('/', { replace: true }) }
      else setError(requestError.message)
    } finally { setSubmitting(false) }
  }

  return <><NavBar /><main className="page-shell narrow-shell"><div className="page-heading"><p className="eyebrow">New shipment</p><h1>Book a parcel</h1><p>Enter the shipment details to see an estimated delivery charge.</p></div>
    <form className="form-card" onSubmit={handleSubmit}>
      <label htmlFor="originHub">Origin hub</label><select id="originHub" value={originHubId} onChange={(event) => setOriginHubId(event.target.value)} required disabled={loadingHubs}><option value="">{loadingHubs ? 'Loading hubs…' : 'Select an origin hub'}</option>{hubs.map((hub) => <option key={hub._id} value={hub._id} disabled={!hub.isOperational}>{hub.name} — {hub.city}{hub.isOperational ? '' : ' (not operational)'}</option>)}</select>
      <label htmlFor="destinationCity">Destination city</label><input id="destinationCity" value={destinationCity} onChange={(event) => setDestinationCity(event.target.value)} placeholder="e.g. Pune" required />
      <label htmlFor="weightKg">Weight in kg</label><input id="weightKg" type="number" min="0.1" max="30" step="0.1" value={weightKg} onChange={(event) => setWeightKg(event.target.value)} required /><p className="field-help">Allowed weight: 0.1 to 30 kg.</p>
      <label htmlFor="serviceType">Service type</label><select id="serviceType" value={serviceType} onChange={(event) => setServiceType(event.target.value)}><option value="standard">Standard</option><option value="express">Express</option></select>
      <div className="estimate-box"><span>Estimated charge</span><strong>₹{estimate || 0}</strong></div>
      {error && <p className="form-error" role="alert">{error}</p>}<button className="button button-primary full-width" type="submit" disabled={submitting || loadingHubs}>{submitting ? 'Booking…' : 'Book parcel'}</button>
      {booking && <section className="booking-confirmation" role="status"><p className="eyebrow">Parcel booked</p><h2>Tracking ID: {booking.trackingId}</h2><p>Server calculated charge: <strong>₹{booking.charge}</strong></p></section>}
    </form></main></>
}

export default BookParcelPage
