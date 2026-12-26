import { useEffect, useRef, useState } from 'react'
import { Bell } from 'lucide-react'
import { API_BASE_URL } from './api'

type ContactMessage = { id: number; name: string; email: string; message: string; created_at: string }

export default function AdminDashboard() {
  const googleButton = useRef<HTMLDivElement>(null)
  const [token, setToken] = useState(() => localStorage.getItem('portfolio_admin_token') || '')
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [error, setError] = useState('')
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined

  const loadMessages = async (sessionToken: string) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/messages`, { headers: { Authorization: `Bearer ${sessionToken}` } })
    if (!response.ok) throw new Error(response.status === 401 ? 'Your admin session has expired. Please sign in again.' : 'Could not load messages.')
    setMessages(await response.json())
  }

  useEffect(() => { if (token) loadMessages(token).catch((reason: Error) => { setError(reason.message); localStorage.removeItem('portfolio_admin_token'); setToken('') }) }, [token])
  useEffect(() => {
    if (token || !clientId || !googleButton.current) return
    const onCredential = async (response: { credential: string }) => {
      setError('')
      try {
        const login = await fetch(`${API_BASE_URL}/api/admin/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ credential: response.credential }) })
        const data = await login.json().catch(() => ({}))
        if (!login.ok) throw new Error(data.detail || 'Sign-in was not accepted.')
        localStorage.setItem('portfolio_admin_token', data.token); setToken(data.token)
      } catch (reason) { setError(reason instanceof Error ? reason.message : 'Sign-in failed.') }
    }
    const render = () => {
      const google = (window as typeof window & { google?: any }).google
      if (!google || !googleButton.current) return
      google.accounts.id.initialize({ client_id: clientId, callback: onCredential })
      google.accounts.id.renderButton(googleButton.current, { theme: 'filled_blue', size: 'large', text: 'signin_with', width: 280 })
    }
    const existing = document.querySelector('script[data-google-identity]')
    if (existing) { render(); return }
    const script = document.createElement('script'); script.src = 'https://accounts.google.com/gsi/client'; script.async = true; script.dataset.googleIdentity = 'true'; script.onload = render; document.head.appendChild(script)
  }, [clientId, token])

  return <main className="admin-page"><style>{`.admin-page{min-height:100vh;padding:48px 6.5%;color:#e8edf7;background:#080d18}.admin-shell{width:min(100%,980px);margin:auto}.admin-top{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:30px}.admin-top h1{margin:0;font-size:clamp(28px,4vw,42px)}.admin-bell{position:relative;border:1px solid var(--line);background:#101a2b;color:#dceaff;border-radius:9px;padding:12px;cursor:pointer}.admin-count{position:absolute;top:-8px;right:-8px;min-width:20px;height:20px;display:grid;place-items:center;border-radius:50%;background:#3988f0;color:#06101f;font-size:10px;font-weight:800}.admin-login,.message-card{border:1px solid var(--line);background:#0d1422;border-radius:12px;padding:28px}.admin-login{max-width:440px;margin:11vh auto}.admin-login h2{margin-top:0}.admin-login p,.message-meta{color:#8f9fb7;line-height:1.7;font-size:13px}.admin-error{color:#ff9a9a;margin-top:14px}.message-list{display:grid;gap:13px}.message-card h3{margin:0 0 5px;font-size:16px}.message-card p{white-space:pre-wrap;line-height:1.65;margin:15px 0 0}.admin-actions{display:flex;gap:10px;align-items:center}.admin-actions button{border:1px solid var(--line);background:transparent;color:#dceaff;padding:10px 13px;border-radius:7px;cursor:pointer}@media(max-width:640px){.admin-page{padding:28px 6.5%}.admin-top{align-items:flex-start}.admin-login,.message-card{padding:20px}}`}</style><div className="admin-shell">{!token ? <section className="admin-login"><span className="section-kicker">PRIVATE ADMIN</span><h2>Portfolio inbox</h2><p>Sign in with the authorized Google account to view recruiter messages.</p>{clientId ? <div ref={googleButton} /> : <p className="admin-error">Google sign-in is not configured yet. Add VITE_GOOGLE_CLIENT_ID in Vercel.</p>}{error && <p className="admin-error">{error}</p>}</section> : <><header className="admin-top"><div><span className="section-kicker">PRIVATE ADMIN</span><h1>Recruiter messages</h1></div><div className="admin-actions"><button className="admin-bell" aria-label="Message inbox" onClick={() => loadMessages(token).catch((reason: Error) => setError(reason.message))}><Bell size={21} /><span className="admin-count">{messages.length}</span></button><button onClick={() => { localStorage.removeItem('portfolio_admin_token'); setToken(''); setMessages([]) }}>Sign out</button></div></header>{error && <p className="admin-error">{error}</p>}<section className="message-list">{messages.length ? messages.map((message) => <article className="message-card" key={message.id}><h3>{message.name}</h3><div className="message-meta"><a href={`mailto:${message.email}`}>{message.email}</a> · {new Date(message.created_at).toLocaleString()}</div><p>{message.message}</p></article>) : <article className="message-card"><h3>No messages yet</h3><p className="message-meta">New contact-form submissions will appear here.</p></article>}</section></>}</div></main>
}
