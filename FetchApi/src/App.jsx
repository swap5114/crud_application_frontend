import './App.css'
import Signup from './Components/Signup.jsx'
import Login from './Components/Login.jsx'
import Home from './Components/Home.jsx'
import ApiFetch from './Components/ApiFetch.jsx'
import { Routes, Route } from 'react-router-dom'
import AuthLayout from './Components/AuthLayout.jsx'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import api from './api/api'
import { login, logout } from './Store/authSlice'

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    api.get('/users/current-user')
      .then((res) => {
        if (res.data) {
          dispatch(login({ userData: res.data.data }))
        } else {
          dispatch(logout())
        }
      })
      .catch((err) => {
        console.log("Not logged in", err)
        dispatch(logout())
      })
      .finally(() => setLoading(false))
  }, [dispatch])

  return !loading ? (
    <div className="App">
      <Routes>
        <Route path="/" element={
          <AuthLayout authentication={false}>
            <Signup />
          </AuthLayout>
        } />
        <Route path="/login" element={
          <AuthLayout authentication={false}>
            <Login />
          </AuthLayout>
        } />
        <Route path="/home" element={
          <AuthLayout authentication={true}>
            <Home />
          </AuthLayout>
        } />
        <Route path="/ApiFetch" element={
          <AuthLayout authentication={true}>
            <ApiFetch />
          </AuthLayout>
        } />
      </Routes>
    </div>
  ) : (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <h1>Loading Application...</h1>
    </div>
  )
}

export default App