import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { authErrorMessage } from '../authErrors.js'
import { sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '../firebase.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

function LoginPage() {
    const { login, loginWithGoogle } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const goTo = location.state?.from ?? '/' // where the guest was going
    const online = useOnlineStatus()
    
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')
    const [busy, setBusy] = useState(false)
 
    async function handleSubmit(event) {
        event.preventDefault()
        setError('')
        setMessage('')
        setBusy(true)
        try {
            // TODO 3: await login(email, password), then navigate(goTo, { replace: true })
            await login(email, password)
            navigate(goTo, { replace: true })
        } catch (err) {
            setError(authErrorMessage(err))
        } finally {
            setBusy(false)
        }
    }

    async function handleGoogle() {
        setError('')
        try {
            // TODO 4: same as TODO 3, but await loginWithGoogle()
            await loginWithGoogle()
            navigate(goTo, { replace: true })
        } catch (err) {
            setError(authErrorMessage(err))
        }
    }

    async function handleForgotPassword(event) {
        event.preventDefault()
        setError('')
        setMessage('')

        if (!email.trim()) {
            setError('Enter your email address to reset your password.')
            return
        }

        try {
            await sendPasswordResetEmail(auth, email.trim())
            setMessage('Password reset email sent. Check your inbox.')
        } catch (err) {
            setError(authErrorMessage(err))
        }
    }
  
    return (
        <section className="auth-page">
            <form className="card form" onSubmit={handleSubmit}>
                <h2>Log in</h2>
                <label htmlFor="email">Email</label>
                <input id="email" type="email" value={email}
                    onChange={(e) => setEmail(e.target.value)} required />
                <label htmlFor="password">Password</label>
                <input id="password" type="password" value={password}
                    onChange={(e) => setPassword(e.target.value)} required />
                {error && <p className="field-error" role="alert">{error}</p>}

                {message && <p className="field-message" role="alert">{message}</p>}
                <div style={{ margin: '0.5rem 0', textAlign: 'right' }}>
                    <button type="button" className="btn-link" onClick={handleForgotPassword} 
                    style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0, textDecoration: 'underline' }}>
                        Forgot password?</button>
                        </div>

                {!online && <p className="field-error">You need a connection to log in</p>}
                <button type="submit" className="btn" disabled={busy || !online}>
                    {busy ? 'Logging in…' : 'Log in'}
                </button>
                <button type="button" className="btn btn-outline" onClick={handleGoogle} disabled={!online}>
                Continue with Google
                </button>
                <p className="muted">No account? <Link to="/register" state={location.state}>Register</Link></p>
            </form>
        </section>
    )
}

export default LoginPage