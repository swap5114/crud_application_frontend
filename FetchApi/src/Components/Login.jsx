import React, { useState } from 'react'
import api from '../api/api'
import { useNavigate, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { login as authLogin } from '../Store/authSlice'

const Login = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleLogin = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const response = await api.post('/users/login', {
                email,
                password,
            })

            if (response.data) {
                console.log('Login success', response.data)
                dispatch(authLogin({ userData: response.data.data.user }))
                navigate('/home')
            }
        } catch (err) {
            setError(
                err.response?.data?.message || 'Invalid email or password'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={styles.page}>
            <div style={styles.card} className="fade-in">
                <div style={styles.header}>
                    <div style={styles.logoCircle}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                            <polyline points="10 17 15 12 10 7"></polyline>
                            <line x1="15" y1="12" x2="3" y2="12"></line>
                        </svg>
                    </div>
                    <h2 style={styles.title}>Welcome Back</h2>
                    <p style={styles.subtitle}>Log in to your dashboard to continue</p>
                </div>

                <form onSubmit={handleLogin} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <div style={styles.labelWrapper}>
                            <label style={styles.label}>Password</label>
                            <a href="#" style={styles.forgotPass}>Forgot?</a>
                        </div>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={styles.input}
                            required
                        />
                    </div>

                    {error && <div style={styles.errorAlert}>{error}</div>}

                    <button
                        type="submit"
                        style={{
                            ...styles.submitButton,
                            opacity: loading ? 0.7 : 1,
                        }}
                        disabled={loading}
                    >
                        {loading ? 'Authenticating...' : 'Sign In'}
                    </button>

                    <div style={styles.divider}>
                        <span style={styles.dividerText}>OR</span>
                    </div>

                    <p style={styles.footerLink}>
                        New to our platform? <Link to="/" style={styles.link}>Join for free</Link>
                    </p>
                </form>
            </div>
        </div>
    )
}

const styles = {
    page: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
        padding: '20px',
    },
    card: {
        width: '450px',
        background: '#fff',
        padding: '50px',
        borderRadius: '30px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    },
    header: {
        textAlign: 'center',
        marginBottom: '40px',
    },
    logoCircle: {
        width: '56px',
        height: '56px',
        backgroundColor: '#6366f1',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 20px',
        boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.4)',
    },
    title: {
        fontSize: '30px',
        fontWeight: '700',
        color: '#1e293b',
        marginBottom: '10px',
    },
    subtitle: {
        color: '#64748b',
        fontSize: '16px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    labelWrapper: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    label: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#475569',
    },
    forgotPass: {
        fontSize: '13px',
        fontWeight: '600',
        color: '#6366f1',
    },
    input: {
        padding: '16px 18px',
        borderRadius: '14px',
        border: '1.5px solid #e2e8f0',
        fontSize: '16px',
        transition: 'all 0.2s',
        outline: 'none',
        backgroundColor: '#f8fafc',
    },
    errorAlert: {
        padding: '14px',
        backgroundColor: '#fef2f2',
        border: '1px solid #fee2e2',
        color: '#b91c1c',
        borderRadius: '12px',
        fontSize: '14px',
        textAlign: 'center',
    },
    submitButton: {
        backgroundColor: '#1e293b',
        color: '#fff',
        padding: '16px',
        borderRadius: '14px',
        fontSize: '16px',
        fontWeight: '700',
        border: 'none',
        marginTop: '10px',
        transition: 'all 0.2s',
        cursor: 'pointer',
    },
    divider: {
        position: 'relative',
        height: '1px',
        backgroundColor: '#e2e8f0',
        margin: '10px 0',
        textAlign: 'center',
    },
    dividerText: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: '#fff',
        padding: '0 12px',
        fontSize: '12px',
        fontWeight: '600',
        color: '#94a3b8',
    },
    footerLink: {
        textAlign: 'center',
        fontSize: '15px',
        color: '#64748b',
    },
    link: {
        color: '#6366f1',
        fontWeight: '700',
    }
}

export default Login
