import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from './ui/Toast.jsx'
import { SignedIn, SignedOut, SignInButton, SignOutButton, UserButton } from '@clerk/clerk-react'

export default function Home() {
  const navigate = useNavigate()
  const [files, setFiles] = useState([])
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [query, setQuery] = useState('')
  const [answer, setAnswer] = useState('')
  const [sources, setSources] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef(null)
  const toast = useToast()
  const [pdfPreviews, setPdfPreviews] = useState([])

  const pickFiles = () => inputRef.current?.click()
  const onPickFiles = (e) => setFiles(Array.from(e.target.files || []))
  const onDrop = (e) => {
    e.preventDefault(); e.stopPropagation(); setDragging(false)
    const dropped = Array.from(e.dataTransfer.files || [])
    if (dropped?.length) setFiles(dropped)
  }
  const onDragOver = (e) => { e.preventDefault(); setDragging(true) }
  const onDragLeave = () => setDragging(false)
  const removeFile = (idx) => setFiles(prev => prev.filter((_, i) => i !== idx))
  const doLogout = () => {
    try {
      localStorage.removeItem('saa_authed')
      localStorage.removeItem('saa_username')
    } catch {}
    navigate('/intro', { replace: true })
  }

  React.useEffect(() => {
    const next = files
      .filter(f => (f.type === 'application/pdf') || /\.pdf$/i.test(f.name))
      .map(f => ({ name: f.name, url: URL.createObjectURL(f) }))
    setPdfPreviews(next)
    return () => { next.forEach(p => URL.revokeObjectURL(p.url)) }
  }, [files])

  const doUpload = async () => {
    setError(''); setUploading(true)
    try {
      const form = new FormData()
      files.forEach(f => form.append('files', f))
      const res = await fetch('/api/upload', { method: 'POST', body: form })
      const text = await res.text()
      if (!res.ok) throw new Error(text || 'Upload failed')
      const data = JSON.parse(text)
      toast.success(`Uploaded. Chunks added: ${data.added_chunks}`)
    } catch (e) {
      setError(String(e))
      toast.error(String(e))
    } finally {
      setUploading(false)
    }
  }

  const doQuery = async () => {
    setError(''); setLoading(true); setAnswer(''); setSources([])
    try {
      const res = await fetch('/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, top_k: 5 })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.detail || 'Query failed')
      setAnswer(data.answer)
      setSources(data.sources || [])
    } catch (e) {
      setError(String(e))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="container">
        <div className="topbar">
          <div className="brand">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ marginRight: 8, verticalAlign: 'middle' }}>
              <circle cx="12" cy="12" r="10" fill="#315efb" opacity="0.2" />
              <circle cx="9" cy="11" r="2" fill="#5b8cff" />
              <circle cx="15" cy="11" r="2" fill="#5b8cff" />
              <path d="M8.5 15c1.2 1 2.4 1.5 3.5 1.5S14.8 16 16 15" stroke="#5b8cff" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
            Smart Academic Assistant
          </div>
          <div className="actions">
            <button className="btn outline" onClick={() => window.location.reload()}>Refresh</button>
            <SignedOut>
              <SignInButton mode="modal">
                <button className="btn">Sign in</button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <UserButton appearance={{ elements: { userButtonPopoverCard: { backgroundColor: 'var(--card)' } } }} />
              <SignOutButton>
                <button className="btn">Sign out</button>
              </SignOutButton>
            </SignedIn>
          </div>
        </div>

        <div className="hero">
          <h1>Bring your documents. Ask anything.</h1>
          <p className="muted">Upload PDFs or text files, then query with AI-powered retrieval for grounded answers.</p>
        </div>

        {error && <div className="error">Error: {error}</div>}

        <div className="grid">
          <section className="card">
            <h2>Upload</h2>
            <p className="muted">Accepted: .txt, .md, .csv, .json, .pdf</p>
            <input
              ref={inputRef}
              type="file"
              multiple
              onChange={onPickFiles}
              accept=".txt,.md,.log,.csv,.json,.pdf,application/pdf"
              style={{ display: 'none' }}
            />
            <div
              className={`dropzone ${dragging ? 'dragging' : ''}`}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
            >
              <div style={{ marginBottom: 8 }}>Drag & drop files here</div>
              <button className="btn" onClick={pickFiles} type="button">Browse files</button>
            </div>

            {!!files.length && (
              <div className="files">
                {files.map((f, i) => (
                  <div className="file-row" key={`${f.name}-${i}`}>
                    <div className="name">{f.name}</div>
                    <div className="muted">{(f.size / 1024).toFixed(1)} KB</div>
                    <button className="remove" onClick={() => removeFile(i)} title="Remove">×</button>
                  </div>
                ))}
              </div>
            )}

            {!!pdfPreviews.length && (
              <div style={{ marginTop: 12 }}>
                <div className="muted" style={{ marginBottom: 6 }}>PDF Previews</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 10 }}>
                  {pdfPreviews.map((p, i) => (
                    <div key={`${p.name}-${i}`} className="card" style={{ padding: 0 }}>
                      <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--card-border)', fontSize: 13, color: 'var(--muted)' }}>{p.name}</div>
                      <iframe src={p.url} title={`pdf-${i}`} style={{ width: '100%', height: 320, border: 'none', borderBottomLeftRadius: 12, borderBottomRightRadius: 12, background: 'white' }} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ marginTop: 12 }}>
              <button className="btn" disabled={!files.length || uploading} onClick={doUpload}>
                {uploading ? (<><span className="spinner" /> Uploading…</>) : 'Upload & Index'}
              </button>
            </div>
          </section>

          <section className="card">
            <h2>Ask</h2>
            <textarea
              className="textarea"
              rows={6}
              placeholder="Ask a question about your documents"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div style={{ marginTop: 10 }}>
              <button className="btn" disabled={!query.trim() || loading} onClick={doQuery}>
                {loading ? (<><span className="spinner" /> Thinking…</>) : 'Query'}
              </button>
            </div>

            {loading && (
              <div className="skeleton" style={{ height: 110, marginTop: 10 }} />
            )}
            {answer && !loading && (
              <div className="answer">{answer}</div>
            )}

            {!!sources.length && (
              <div className="sources">
                <h3 style={{ margin: '14px 0 6px' }}>Sources</h3>
                {sources.map((s, i) => (
                  <div className="source" key={s.id ?? i}>
                    <div className="title">{s.file || 'uploaded'}</div>
                    <div className="body">{String(s.text || '').slice(0, 300)}{String(s.text || '').length > 300 ? '…' : ''}</div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
      <div className="container" style={{ paddingTop: 0 }}>
        <div className="muted" style={{ borderTop: '1px solid var(--card-border)', marginTop: 16, paddingTop: 12, fontSize: 13 }}>
          © 2025 Smart Academic Assistant — AI-powered document Q&A
        </div>
      </div>
    </div>
  )
}
