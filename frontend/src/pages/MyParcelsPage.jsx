import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar'
import ParcelCard from '../components/ParcelCard'
import { useAuth } from '../context/AuthContext'
import { apiRequest } from '../services/api'

function MyParcelsPage() {
  const { token, logout } = useAuth()
  const navigate = useNavigate()
  const [parcels, setParcels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    let active = true
    const loadParcels = async () => {
      try {
        const data = await apiRequest('/parcels/my', { token })
        if (active) setParcels(data)
      } catch (requestError) {
        if (!active) return
        if (requestError.status === 401) { logout(); navigate('/', { replace: true }); return }
        setError('Unable to load your parcels. Please try again.')
      } finally {
        if (active) setLoading(false)
      }
    }
    loadParcels()
    return () => { active = false }
  }, [token, logout, navigate])

  const filteredParcels = useMemo(() => filter === 'All' ? parcels : parcels.filter((parcel) => parcel.status === filter), [parcels, filter])

  const handleCancel = async (trackingId) => {
    try {
      const updated = await apiRequest(`/parcels/${encodeURIComponent(trackingId)}/cancel`, { method: 'PATCH', token, body: JSON.stringify({}) })
      setParcels((current) => current.map((parcel) => parcel.trackingId === trackingId
        ? { ...updated, originHubId: updated.originHubId || parcel.originHubId }
        : parcel))
    } catch (requestError) {
      if (requestError.status === 401) { logout(); navigate('/', { replace: true }); return }
      setError(requestError.message || 'Unable to cancel this parcel.')
    }
  }

  return <><NavBar /><main className="page-shell"><div className="page-heading heading-row"><div><p className="eyebrow">Shipment overview</p><h1>My parcels</h1><p>Track every shipment from booking to delivery.</p></div><Link className="button button-primary" to="/book">Book a parcel</Link></div>
    <div className="filter-row"><label htmlFor="statusFilter">Filter by status</label><select id="statusFilter" value={filter} onChange={(event) => setFilter(event.target.value)}><option>All</option>{['booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'].map((status) => <option key={status}>{status}</option>)}</select></div>
    {loading && <p role="status">Loading parcels…</p>}{error && <p className="form-error" role="alert">{error}</p>}
    {!loading && !error && filteredParcels.length === 0 && <p className="empty-state">{parcels.length ? 'No parcels match this status.' : 'You have no parcels yet. Book your first parcel to see it here.'}</p>}
    {!loading && !error && <section className="parcel-grid" aria-label="Parcel list">{filteredParcels.map((parcel) => <ParcelCard key={parcel._id || parcel.trackingId} trackingId={parcel.trackingId} destinationCity={parcel.destinationCity} weightKg={parcel.weightKg} serviceType={parcel.serviceType} status={parcel.status} charge={parcel.charge} onCancel={handleCancel} />)}</section>}
  </main></>
}

export default MyParcelsPage
