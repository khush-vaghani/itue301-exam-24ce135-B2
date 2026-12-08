import { useState } from 'react'
import { Link } from 'react-router-dom'
import NavBar from '../components/NavBar'
import ParcelCard from '../components/ParcelCard'

// Temporary development fixtures. Remove when Task 2 API integration is added.
const initialDevelopmentParcels = [
  { trackingId: 'SP-24001', destinationCity: 'Pune', weightKg: 2, serviceType: 'standard', status: 'booked', charge: 90 },
  { trackingId: 'SP-24002', destinationCity: 'Delhi', weightKg: 4, serviceType: 'express', status: 'in-transit', charge: 195 },
  { trackingId: 'SP-24003', destinationCity: 'Chennai', weightKg: 1.5, serviceType: 'standard', status: 'out-for-delivery', charge: 80 },
  { trackingId: 'SP-24004', destinationCity: 'Kolkata', weightKg: 3, serviceType: 'express', status: 'delivered', charge: 165 },
  { trackingId: 'SP-24005', destinationCity: 'Jaipur', weightKg: 0.8, serviceType: 'standard', status: 'cancelled', charge: 66 },
]

function MyParcelsPage() {
  const [parcels, setParcels] = useState(initialDevelopmentParcels)
  const [notice, setNotice] = useState('')

  const handleCancel = (trackingId) => {
    setParcels((currentParcels) => currentParcels.map((parcel) => (
      parcel.trackingId === trackingId ? { ...parcel, status: 'cancelled' } : parcel
    )))
    setNotice(`${trackingId} was marked as cancelled in the frontend preview.`)
  }

  return (
    <>
      <NavBar />
      <main className="page-shell">
        <div className="page-heading heading-row">
          <div>
            <p className="eyebrow">Shipment overview</p>
            <h1>My parcels</h1>
            <p>Track every shipment from booking to delivery.</p>
          </div>
          <Link className="button button-primary" to="/book">Book a parcel</Link>
        </div>
        <p className="fixture-note">Temporary development fixtures — these parcels are not loaded from MongoDB.</p>
        {notice && <p className="success-message" role="status">{notice}</p>}
        <section className="parcel-grid" aria-label="Parcel list">
          {parcels.map((parcel) => <ParcelCard key={parcel.trackingId} {...parcel} onCancel={handleCancel} />)}
        </section>
      </main>
    </>
  )
}

export default MyParcelsPage
