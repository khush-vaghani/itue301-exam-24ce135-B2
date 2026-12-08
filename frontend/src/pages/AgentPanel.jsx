import NavBar from '../components/NavBar'

function AgentPanel() {
  return (
    <>
      <NavBar />
      <main className="page-shell narrow-shell">
        <div className="page-heading">
          <p className="eyebrow">Operations workspace</p>
          <h1>Agent Panel</h1>
          <p>Manage parcel progress and keep customers informed at each delivery stage.</p>
        </div>
        <section className="placeholder-card">
          <h2>Parcel Status Management</h2>
          <p>Agent status updates will be connected to the Express API in a later examination task.</p>
        </section>
      </main>
    </>
  )
}

export default AgentPanel
