import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar'

const developmentHubs = ['Mumbai Central Hub', 'Delhi North Hub', 'Bengaluru Hub', 'Chennai South Hub']

function BookParcelPage() {
  const navigate = useNavigate()
  const [originHub, setOriginHub] = useState('')
  const [destinationCity, setDestinationCity] = useState('')
  const [weightKg, setWeightKg] = useState('')
  const [serviceType, setServiceType] = useState('standard')
  const [message, setMessage] = useState('')

  const estimate = Math.round(
    (50 + 20 * Number(weightKg)) *
    (serviceType === 'express' ? 1.5 : 1),
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('This is a frontend preview. The parcel has not been saved to MongoDB.')
  }

  return (
    <>
      <NavBar />
      <main className="page-shell narrow-shell">
        <div className="page-heading">
          <p className="eyebrow">New shipment</p>
          <h1>Book a parcel</h1>
          <p>Enter the shipment details to see an estimated delivery charge.</p>
        </div>
        <form className="form-card" onSubmit={handleSubmit}>
          <p className="fixture-note">Temporary hub fixtures for frontend development — API data will be added in Task 2.</p>
          <label htmlFor="originHub">Origin hub</label>
          <select id="originHub" value={originHub} onChange={(event) => setOriginHub(event.target.value)} required>
            <option value="">Select an origin hub</option>
            {developmentHubs.map((hub) => <option key={hub} value={hub}>{hub}</option>)}
          </select>
          <label htmlFor="destinationCity">Destination city</label>
          <input id="destinationCity" value={destinationCity} onChange={(event) => setDestinationCity(event.target.value)} placeholder="e.g. Pune" required />
          <label htmlFor="weightKg">Weight in kg</label>
          <input id="weightKg" type="number" min="0.1" max="30" step="0.1" value={weightKg} onChange={(event) => setWeightKg(event.target.value)} required />
          <p className="field-help">Allowed weight: 0.1 to 30 kg.</p>
          <label htmlFor="serviceType">Service type</label>
          <select id="serviceType" value={serviceType} onChange={(event) => setServiceType(event.target.value)}>
            <option value="standard">Standard</option>
            <option value="express">Express</option>
          </select>
          <div className="estimate-box">
            <span>Estimated charge</span>
            <strong>₹{estimate || 0}</strong>
          </div>
          <button className="button button-primary full-width" type="submit">Review booking</button>
          {message && <p className="success-message" role="status">{message}</p>}
          <button className="text-button" type="button" onClick={() => navigate('/my-parcels')}>Back to my parcels</button>
        </form>
      </main>
    </>
  )
}

export default BookParcelPage
