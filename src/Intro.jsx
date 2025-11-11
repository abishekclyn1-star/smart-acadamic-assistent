import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Intro({ onContinue }) {
  const navigate = useNavigate()

  const handleContinue = () => {
    try { localStorage.setItem('saa_intro_seen', '1') } catch {}
    if (typeof onContinue === 'function') onContinue()
    navigate('/login', { replace: true })
  }

  return (
    <div className="login-stage">
      <div className="chat-bg">
        <div className="bot-orb" />
        <div className="bubble large left" style={{ left: '8%', top: '18%', maxWidth: 280 }}>
          Hi! I’m your study bot.
        </div>
        <div className="bubble small right" style={{ right: '12%', top: '28%' }}>
          I summarize, cite sources, and explain.
        </div>
        <div className="bubble small left" style={{ left: '10%', bottom: '22%' }}>
          Drop PDFs • Ask questions
          <span className="typing" style={{ marginLeft: 6 }}>
            <span className="dot" /><span className="dot" /><span className="dot" />
          </span>
        </div>
        <div className="glow-chip" style={{ left: '22%', top: '12%', width: 140, height: 34 }} />
        <div className="glow-chip" style={{ right: '20%', bottom: '16%', width: 220, height: 42 }} />
      </div>
      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 760, background: 'white', borderRadius: 16, boxShadow: '0 14px 40px rgba(0,0,0,0.25)', padding: 28, fontFamily: 'Inter, system-ui, Arial', textAlign: 'center' }}>
        <h1 style={{ margin: '0 0 8px 0', fontSize: 38 }}>Smart Academic Assistant</h1>
        <p style={{ margin: '0 0 18px 0', color: '#444', fontSize: 16 }}>
          Chat with your documents. Get grounded answers with citations and concise summaries.
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 18 }}>
          <span style={{ background: '#eef2ff', color: '#315efb', borderRadius: 999, padding: '6px 10px', fontWeight: 600, fontSize: 12 }}>PDFs</span>
          <span style={{ background: '#eef2ff', color: '#315efb', borderRadius: 999, padding: '6px 10px', fontWeight: 600, fontSize: 12 }}>Summaries</span>
          <span style={{ background: '#eef2ff', color: '#315efb', borderRadius: 999, padding: '6px 10px', fontWeight: 600, fontSize: 12 }}>Citations</span>
          <span style={{ background: '#eef2ff', color: '#315efb', borderRadius: 999, padding: '6px 10px', fontWeight: 600, fontSize: 12 }}>Q&A</span>
        </div>
        <button onClick={handleContinue} className="btn" style={{ padding: '12px 18px', fontSize: 16 }}>
          Get Started
        </button>
      </div>
    </div>
  )
}
