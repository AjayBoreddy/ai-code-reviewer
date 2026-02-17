'use client'
import { useState } from 'react'

export default function Home() {
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('javascript')
  const [review, setReview] = useState('')
  const [loading, setLoading] = useState(false)
  const [apiKey, setApiKey] = useState('')

  const reviewCode = async () => {
    if (!code.trim() || !apiKey) return
    setLoading(true)
    setReview('')
    const res = await fetch('/api/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, language, apiKey })
    })
    const data = await res.json()
    setReview(data.review || data.error)
    setLoading(false)
  }

  return (
    <div style={{ fontFamily: "'JetBrains Mono', monospace", background: '#0d1117', minHeight: '100vh', color: '#c9d1d9', padding: '40px 20px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <h1 style={{ fontSize: '2rem', color: '#58a6ff', marginBottom: 8, fontWeight: 700 }}>⚡ AI Code Reviewer</h1>
        <p style={{ color: '#8b949e', marginBottom: 24 }}>Paste your code and get instant, actionable feedback from Claude.</p>
        <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
          <input value={apiKey} onChange={e => setApiKey(e.target.value)} placeholder="Anthropic API Key" type="password"
            style={{ flex: 1, background: '#161b22', border: '1px solid #30363d', color: '#c9d1d9', padding: '10px 14px', borderRadius: 6 }} />
          <select value={language} onChange={e => setLanguage(e.target.value)}
            style={{ background: '#161b22', border: '1px solid #30363d', color: '#c9d1d9', padding: '10px 14px', borderRadius: 6 }}>
            {['javascript','python','typescript','rust','go','java','c++','ruby'].map(l => <option key={l}>{l}</option>)}
          </select>
        </div>
        <textarea value={code} onChange={e => setCode(e.target.value)} placeholder="// Paste your code here..." rows={14}
          style={{ width: '100%', background: '#161b22', border: '1px solid #30363d', color: '#c9d1d9', padding: 16, borderRadius: 6, fontFamily: 'inherit', fontSize: '0.9rem', resize: 'vertical', marginBottom: 12 }} />
        <button onClick={reviewCode} disabled={loading}
          style={{ background: '#238636', color: 'white', border: 'none', padding: '12px 24px', borderRadius: 6, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 700, fontSize: '1rem' }}>
          {loading ? 'Reviewing...' : 'Review Code →'}
        </button>
        {review && (
          <div style={{ marginTop: 24, background: '#161b22', border: '1px solid #30363d', borderRadius: 6, padding: 20, whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
            {review}
          </div>
        )}
      </div>
    </div>
  )
}
