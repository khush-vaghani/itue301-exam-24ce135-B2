import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function LoginPage() {
  const { token, role, login, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [isRegistering, setIsRegistering] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  if (token) {
    return <Navigate to={role === 'agent' ? '/agent' : '/my-parcels'} replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (isRegistering) {
        await register({ name, email, password, phone })
        setIsRegistering(false)
        setError('Registration successful. You can now log in.')
      } else {
        const account = await login(email, password)
        navigate(account.role === 'agent' ? '/agent' : (location.state?.from?.pathname || '/my-parcels'), { replace: true })
      }
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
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
        <h2 id="login-heading">{isRegistering ? 'Create your customer account' : 'Sign in to SwiftParcel'}</h2>
        <form onSubmit={handleSubmit}>
          {isRegistering && <><label htmlFor="name">Name</label><input id="name" value={name} onChange={(event) => setName(event.target.value)} required /><label htmlFor="phone">Phone</label><input id="phone" value={phone} onChange={(event) => setPhone(event.target.value)} /></>}
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary full-width" type="submit" disabled={loading}>{loading ? 'Please wait…' : isRegistering ? 'Register' : 'Login'}</button>
        </form>
        <button className="text-button auth-toggle" type="button" onClick={() => { setIsRegistering(!isRegistering); setError('') }}>{isRegistering ? 'Already registered? Sign in' : 'New to SwiftParcel? Create an account'}</button>
      </section>
    </main>
  )
}

export default LoginPage
