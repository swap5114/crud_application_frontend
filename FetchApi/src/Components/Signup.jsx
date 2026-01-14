import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

const Signup = () => {
    const navigate = useNavigate()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)

    const handleSignup = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        setSuccess(false)

        try {
            await axios.post('http://localhost:5000/api/v1/users/register', {
                name,
                email,
                password
            })

            setSuccess(true)
            setName('')
            setEmail('')
            setPassword('')

            setTimeout(() => {
                navigate('/login')
            }, 1500)
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={styles.page}>
            <div style={styles.container} className="fade-in">
                {/* Left Side: Branding/Visual */}
                <div style={styles.brandingSection}>
                    <div style={styles.glassCard}>
                        <h1 style={styles.brandTitle}>Join our Community</h1>
                        <p style={styles.brandText}>Start your journey with us today. Create an account to access exclusive features and personalized content.</p>
                        <div style={styles.statsContainer}>
                            <div style={styles.statItem}>
                                <div style={styles.statNumber}>10k+</div>
                                <div style={styles.statLabel}>Active Users</div>
                            </div>
                            <div style={styles.statItem}>
                                <div style={styles.statNumber}>500+</div>
                                <div style={styles.statLabel}>Resources</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Form */}
                <div style={styles.formSection}>
                    <div style={styles.header}>
                        <h2 style={styles.title}>Create Account</h2>
                        <p style={styles.subtitle}>Fill in your details to get started</p>
                    </div>

                    <form onSubmit={handleSignup} style={styles.form}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                style={styles.input}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Email Address</label>
                            <input
                                type="email"
                                placeholder="name@example.com"
                                style={styles.input}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Password</label>
                            <input
                                type="password"
                                placeholder="Create a strong password"
                                style={styles.input}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </div>

                        {error && <div style={styles.errorAlert}>{error}</div>}
                        {success && <div style={styles.successAlert}>Account created! Redirecting...</div>}

                        <button
                            type="submit"
                            style={{
                                ...styles.submitButton,
                                opacity: loading ? 0.7 : 1
                            }}
                            disabled={loading}
                        >
                            {loading ? 'Creating account...' : 'Create Account'}
                        </button>

                        <p style={styles.footerLink}>
                            Already have an account? <Link to="/login" style={styles.link}>Sign in</Link>
                        </p>
                    </form>
                </div>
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
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        padding: '20px',
    },
    container: {
        width: '1000px',
        maxWidth: '100%',
        display: 'flex',
        backgroundColor: '#fff',
        borderRadius: '24px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden',
        minHeight: '600px',
    },
    brandingSection: {
        flex: 1,
        background: 'linear-gradient(rgba(99, 102, 241, 0.9), rgba(79, 70, 229, 0.9)), url("https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2029&auto=format&fit=crop") center/cover',
        padding: '60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        color: '#fff',
        '@media (max-width: 850px)': {
            display: 'none',
        },
    },
    glassCard: {
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        padding: '40px',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
    },
    brandTitle: {
        fontSize: '32px',
        fontWeight: '700',
        marginBottom: '16px',
        color: '#fff',
    },
    brandText: {
        fontSize: '16px',
        lineHeight: '1.6',
        opacity: '0.9',
        marginBottom: '32px',
    },
    statsContainer: {
        display: 'flex',
        gap: '40px',
    },
    statItem: {
        display: 'flex',
        flexDirection: 'column',
    },
    statNumber: {
        fontSize: '24px',
        fontWeight: '700',
    },
    statLabel: {
        fontSize: '12px',
        opacity: '0.8',
        textTransform: 'uppercase',
        letterSpacing: '1px',
    },
    formSection: {
        flex: 1,
        padding: '60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    header: {
        marginBottom: '32px',
    },
    title: {
        fontSize: '28px',
        fontWeight: '700',
        color: '#1e293b',
        marginBottom: '8px',
    },
    subtitle: {
        color: '#64748b',
        fontSize: '16px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    label: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#475569',
    },
    input: {
        padding: '14px 16px',
        borderRadius: '12px',
        border: '1.5px solid #e2e8f0',
        fontSize: '15px',
        transition: 'all 0.2s',
        outline: 'none',
        '&:focus': {
            borderColor: '#6366f1',
            boxShadow: '0 0 0 4px rgba(99, 102, 241, 0.1)',
        }
    },
    errorAlert: {
        padding: '12px',
        backgroundColor: '#fef2f2',
        border: '1px solid #fee2e2',
        color: '#b91c1c',
        borderRadius: '10px',
        fontSize: '14px',
    },
    successAlert: {
        padding: '12px',
        backgroundColor: '#f0fdf4',
        border: '1px solid #dcfce7',
        color: '#15803d',
        borderRadius: '10px',
        fontSize: '14px',
    },
    submitButton: {
        backgroundColor: '#6366f1',
        color: '#fff',
        padding: '14px',
        borderRadius: '12px',
        fontSize: '16px',
        fontWeight: '600',
        border: 'none',
        marginTop: '10px',
        transition: 'all 0.2s',
        boxShadow: '0 4px 6px -1px rgba(99, 102, 241, 0.4)',
    },
    footerLink: {
        textAlign: 'center',
        marginTop: '24px',
        fontSize: '14px',
        color: '#64748b',
    },
    link: {
        color: '#6366f1',
        fontWeight: '600',
    }
}

export default Signup