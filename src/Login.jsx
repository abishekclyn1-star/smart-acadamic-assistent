import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login({ onSuccess }) {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('saa_authed')
    if (saved === '1' && typeof onSuccess === 'function') {
      onSuccess()
    }
  }, [onSuccess])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!username.trim() || !password.trim()) {
      setError('Please enter username and password.')
      return
    }
    try {
      setLoading(true)
      // Placeholder: integrate with real auth API here
      await new Promise((r) => setTimeout(r, 400))
      localStorage.setItem('saa_authed', '1')
      localStorage.setItem('saa_username', username)
      if (typeof onSuccess === 'function') onSuccess()
      navigate('/', { replace: true })
    } catch (e) {
      setError('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-stage">
      <div className="chat-bg">
        <div className="bot-orb" />
        <div className="bubble large left" style={{ left: '6%', top: '14%', maxWidth: 260 }}>
          Hello! I’m your study bot.
        </div>
        <div className="bubble small right" style={{ right: '10%', top: '34%' }}>
          Ask anything about your docs
          <span className="typing">
            <span className="dot" /><span className="dot" /><span className="dot" />
          </span>
        </div>
        <div className="bubble small left" style={{ left: '12%', bottom: '20%' }}>
          Summaries • Sources • Answers
        </div>
        <div className="glow-chip" style={{ left: '20%', top: '10%', width: 160, height: 32 }} />
        <div className="glow-chip" style={{ right: '18%', bottom: '18%', width: 200, height: 38 }} />
      </div>
      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 420, background: 'white', borderRadius: 12, boxShadow: '0 10px 30px rgba(0,0,0,0.2)', padding: 24, fontFamily: 'Inter, system-ui, Arial' }}>
        <h1 style={{ margin: '0 0 8px 0', fontSize: 28 }}>Welcome</h1>
        <p style={{ margin: '0 0 24px 0', color: '#444' }}>Sign in to continue</p>

        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="your_username"
            style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #ccc', marginBottom: 14 }}
          />

          <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #ccc', marginBottom: 16 }}
          />

          {error && <div style={{ color: 'crimson', marginBottom: 12 }}>{error}</div>}

          <button type="submit" disabled={loading} className="btn" style={{ width: '100%' }}>
            {loading ? (<><span className="spinner" /> Signing in…</>) : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  )
}
