import React from 'react'
import { useState, useEffect } from 'react'


const ApiFetch = () => {
    const [data, setdata] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch('https://jsonplaceholder.typicode.com/posts')
            if (!res.ok) {
                throw new Error('Network response was not ok')
            }
            const data = await res.json()
            setdata(data)
            setLoading(false)
        }
        fetchData()
    }, [])
    return (
        <div>
            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p>Error: {error.message}</p>
            ) : (
                <ul>
                    {data.map((item) => (
                        <li key={item.id}>{item.title}</li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default ApiFetch