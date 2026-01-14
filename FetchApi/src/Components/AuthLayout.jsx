import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

export default function AuthLayout({ children, authentication = true }) {
    const navigate = useNavigate()
    const [loader, setLoader] = useState(true)
    const authStatus = useSelector(state => state.auth.status)

    useEffect(() => {
        if (authentication && authStatus !== authentication) {
            navigate("/login")
        } else if (!authentication && authStatus !== authentication) {
            navigate("/home")
        }
        setLoader(false)
    }, [authStatus, navigate, authentication])

    return loader ? (
        <div style={styles.loaderContainer}>
            <div style={styles.spinner}></div>
            <h1 style={styles.loaderText}>Verifying Session...</h1>
        </div>
    ) : <>{children}</>
}

const styles = {
    loaderContainer: {
        height: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8fafc',
        fontFamily: 'Outfit, sans-serif',
    },
    spinner: {
        width: '50px',
        height: '50px',
        border: '5px solid #e2e8f0',
        borderTop: '5px solid #6366f1',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        marginBottom: '20px',
    },
    loaderText: {
        fontSize: '24px',
        color: '#1e293b',
        fontWeight: '600',
    }
}

// Inject keyframes for spinner
if (typeof document !== 'undefined') {
    const styleSheet = document.createElement("style")
    styleSheet.innerText = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `
    document.head.appendChild(styleSheet)
}
