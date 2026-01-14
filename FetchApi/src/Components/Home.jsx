import React, { useEffect } from 'react'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useInView } from 'react-intersection-observer'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../Store/authSlice'
import api from '../api/api'
import { useNavigate } from 'react-router-dom'

const fetchImages = async ({ pageParam = 2 }) => {
    const res = await fetch(`https://picsum.photos/v2/list?page=${pageParam}&limit=12`)
    if (!res.ok) throw new Error('Network response was not ok')
    return res.json()
}

const Home = () => {
    const dispatch = useDispatch()
    const userData = useSelector((state) => state.auth.userData)
    const { ref, inView } = useInView()
    const navigate = useNavigate()

    const {
        data,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        status,
    } = useInfiniteQuery({
        queryKey: ['images'],
        queryFn: fetchImages,
        getNextPageParam: (lastPage, allPages) => {
            return lastPage.length > 0 ? allPages.length + 1 : undefined
        },
        initialPageParam: 1,
    })

    useEffect(() => {
        if (inView && hasNextPage) {
            fetchNextPage()
        }
    }, [inView, fetchNextPage, hasNextPage])

    const handleLogout = async () => {
        try {
            await api.post('/users/logout')
            dispatch(logout())
        } catch (error) {
            console.error("Logout failed", error)
        }
    }

    if (status === 'pending') return <div style={styles.center}><h1>Initializing Feed...</h1></div>
    if (status === 'error') return <div style={styles.center}><h1>Error: {error.message}</h1></div>

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <div style={styles.userInfo}>
                    <h2 style={styles.title}>Welcome, {userData?.name || 'User'}</h2>
                    <p style={styles.subtitle}>Discover amazing photography</p>
                    <button onClick={() => navigate('/ApiFetch')} style={styles.profileBtn}>
                        CALL API
                    </button>
                </div>
                <button onClick={handleLogout} style={styles.logoutBtn}>
                    Logout
                </button>
            </header>

            <div style={styles.grid}>
                {data.pages.map((group, i) => (
                    <React.Fragment key={i}>
                        {group.map((image) => (
                            <div key={image.id} style={styles.imageCard}>
                                <img
                                    src={image.download_url}
                                    alt={image.author}
                                    style={styles.image}
                                    loading="lazy"
                                />
                                <div style={styles.overlay}>
                                    <span style={styles.author}>by {image.author}</span>
                                </div>
                            </div>
                        ))}
                    </React.Fragment>
                ))}
            </div>

            <div ref={ref} style={styles.loader}>
                {isFetchingNextPage
                    ? <div style={styles.spinner}></div>
                    : hasNextPage
                        ? 'Scroll for more...'
                        : 'You reached the end! 🎉'}
            </div>
        </div>
    )
}

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '40px 20px',
        fontFamily: 'Inter, sans-serif',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '40px',
        padding: '20px',
        background: '#fff',
        borderRadius: '20px',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
    },
    userInfo: {
        display: 'flex',
        flexDirection: 'column',
    },
    title: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#1e293b',
        margin: 0,
    },
    subtitle: {
        fontSize: '14px',
        color: '#64748b',
        margin: 0,
    },
    logoutBtn: {
        padding: '10px 20px',
        backgroundColor: '#fee2e2',
        color: '#ef4444',
        border: 'none',
        borderRadius: '12px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '24px',
    },
    imageCard: {
        position: 'relative',
        height: '350px',
        borderRadius: '20px',
        overflow: 'hidden',
        backgroundColor: '#e2e8f0',
        transition: 'transform 0.3s ease',
        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
        cursor: 'zoom-in',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    overlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '20px',
        background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
        color: '#fff',
        opacity: 0,
        transition: 'opacity 0.3s',
    },
    author: {
        fontSize: '14px',
        fontWeight: '500',
    },
    center: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
    },
    loader: {
        textAlign: 'center',
        padding: '40px',
        fontSize: '16px',
        color: '#64748b',
        fontWeight: '500',
    },
    spinner: {
        width: '30px',
        height: '30px',
        border: '3px solid #e2e8f0',
        borderTop: '3px solid #6366f1',
        borderRadius: '50%',
        margin: '0 auto',
        animation: 'spin 1s linear infinite',
    },
}

// Hover effect via style injection since we aren't using Tailwind
if (typeof document !== 'undefined') {
    const style = document.createElement('style')
    style.innerHTML = `
        div[style*="imageCard"]:hover { transform: translateY(-8px); }
        div[style*="imageCard"]:hover div[style*="overlay"] { opacity: 1; }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    `
    document.head.appendChild(style)
}

export default Home
