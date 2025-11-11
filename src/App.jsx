import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Intro from './Intro.jsx'
import Login from './Login.jsx'
import Home from './Home.jsx'

export default function App() {
  const location = useLocation()

  const authed = typeof window !== 'undefined' && localStorage.getItem('saa_authed') === '1'
  const introSeen = typeof window !== 'undefined' && localStorage.getItem('saa_intro_seen') === '1'

  return (
    <Routes location={location}>
      <Route path="/intro" element={<Intro />} />
      <Route
        path="/login"
        element={
          !introSeen ? (
            <Navigate to="/intro" replace />
          ) : authed ? (
            <Navigate to="/" replace />
          ) : (
            <Login />
          )
        }
      />
      <Route
        path="/"
        element={
          !introSeen ? (
            <Navigate to="/intro" replace />
          ) : !authed ? (
            <Navigate to="/login" replace />
          ) : (
            <Home />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
