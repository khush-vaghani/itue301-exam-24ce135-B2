import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function LoginPage() {
  const { token, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (token) {
    return <Navigate to="/my-parcels" replace />
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = login(email, password)
    if (!result.success) {
      setError(result.message)
      return
    }
    navigate(location.state?.from?.pathname || '/my-parcels', { replace: true })
  }

  const useDevelopmentAccount = (accountEmail, accountPassword) => {
    setEmail(accountEmail)
    setPassword(accountPassword)
    setError('')
  }

  return (
    <main className="login-layout">
      <section className="login-intro">
        <span className="brand-mark large-mark">S</span>
        <p className="eyebrow">Courier booking and tracking</p>
        <h1>Deliver with confidence.</h1>
        <p>One clear workspace for booking parcels, following their journey, and coordinating the final mile.</p>
      </section>
      <section className="login-card" aria-labelledby="login-heading">
        <p className="eyebrow">Welcome back</p>
        <h2 id="login-heading">Sign in to SwiftParcel</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary full-width" type="submit">Login</button>
        </form>
        <div className="development-login">
          <p className="card-label">Temporary development login — remove during Task 2</p>
          <div className="dev-account-buttons">
            <button type="button" className="button button-quiet" onClick={() => useDevelopmentAccount('customer@example.com', 'customer123')}>Use customer</button>
            <button type="button" className="button button-quiet" onClick={() => useDevelopmentAccount('agent@example.com', 'agent123')}>Use agent</button>
          </div>
          <small>Customer: customer@example.com / customer123<br />Agent: agent@example.com / agent123</small>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
