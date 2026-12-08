const statusColours = {
  booked: 'status-blue',
  'in-transit': 'status-orange',
  'out-for-delivery': 'status-purple',
  delivered: 'status-green',
  cancelled: 'status-grey',
}

function ParcelCard({ trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel }) {
  return (
    <article className="parcel-card">
      <div className="parcel-card-header">
        <div>
          <p className="card-label">Tracking ID</p>
          <h3>{trackingId}</h3>
        </div>
        <span className={`status-badge ${statusColours[status] || 'status-grey'}`}>
          {status.replaceAll('-', ' ')}
        </span>
      </div>
      {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
      <dl className="parcel-details">
        <div><dt>Destination</dt><dd>{destinationCity}</dd></div>
        <div><dt>Weight</dt><dd>{weightKg} kg</dd></div>
        <div><dt>Service</dt><dd>{serviceType}</dd></div>
        <div><dt>Charge</dt><dd>₹{charge}</dd></div>
      </dl>
      {status === 'booked' && (
        <button className="button button-outline" type="button" onClick={() => onCancel(trackingId)}>
          Cancel parcel
        </button>
      )}
    </article>
  )
}

export default ParcelCard
