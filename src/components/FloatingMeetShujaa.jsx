import { useEffect, useRef, useState } from 'react'
import { Bot, X, Send, Sparkles, LoaderCircle, ArrowUpRight } from 'lucide-react'
import './FloatingMeetShujaa.css'
import './MeetEditorialTheme.css'

const starters = ['Tell me about Shujaa', 'What projects has he built?', 'How can I hire him?']
const greeting = { role: 'assistant', content: "Hi! I'm Meet Shujaa. Ask me about Shujaa's skills, projects, services, or how to work with him." }

export default function FloatingMeetShujaa() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([greeting])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const endRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
    inputRef.current?.focus()
  }, [open, messages, loading])

  useEffect(() => {
    if (!open) return
    function onKeyDown(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  async function sendMessage(value = input) {
    const question = value.trim()
    if (!question || loading) return
    const next = [...messages, { role: 'user', content: question }]
    setMessages(next)
    setInput('')
    setError('')
    setLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-10) }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Please try again in a moment.')
      setMessages(current => [...current, { role: 'assistant', content: data.reply }])
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {open && <button className="meet-widget-backdrop" aria-label="Close Meet Shujaa chat" onClick={() => setOpen(false)} />}
      <aside className={'meet-widget-panel' + (open ? ' is-open' : '')} aria-hidden={!open} aria-label="Meet Shujaa chat">
        <div className="meet-widget-header">
          <div className="meet-widget-brand-icon"><Sparkles size={19} /></div>
          <div className="meet-widget-heading"><strong>Meet Shujaa</strong><span><i /> Personal portfolio assistant</span></div>
          <button className="meet-widget-close" onClick={() => setOpen(false)} aria-label="Close chat"><X size={19} /></button>
        </div>
        <div className="meet-widget-intro">
          <span className="meet-widget-kicker">YOUR QUICK GUIDE</span>
          <h3>How can I help?</h3>
          <p>Ask about the work, the tools behind it, or what working together could look like. No awkward small talk required.</p>
        </div>
        <div className="meet-widget-messages" aria-live="polite">
          {messages.map((message, index) => (
            <div className={'meet-widget-row ' + (message.role === 'user' ? 'from-user' : 'from-assistant')} key={index}>
              {message.role === 'assistant' && <span className="meet-widget-avatar"><Bot size={14} /></span>}
              <div className="meet-widget-bubble">{message.content}</div>
            </div>
          ))}
          {loading && <div className="meet-widget-thinking"><LoaderCircle size={15} /> Thinking…</div>}
          <div ref={endRef} />
        </div>
        {messages.length === 1 && <div className="meet-widget-starters">{starters.map(item => <button key={item} onClick={() => sendMessage(item)}>{item}<ArrowUpRight size={13} /></button>)}</div>}
        {error && <p className="meet-widget-error" role="alert">{error}</p>}
        <form className="meet-widget-composer" onSubmit={event => { event.preventDefault(); sendMessage() }}>
          <input ref={inputRef} value={input} onChange={event => setInput(event.target.value)} placeholder="Ask about Shujaa…" maxLength={1200} disabled={loading} aria-label="Ask Meet Shujaa" />
          <button type="submit" disabled={loading || !input.trim()} aria-label="Send message"><Send size={17} /></button>
        </form>
        <div className="meet-widget-footer"><a href="/meet-shujaa">Open full chat <ArrowUpRight size={13} /></a><span>Profile-based answers</span></div>
      </aside>
      <button className={'meet-widget-launcher' + (open ? ' is-hidden' : '')} onClick={() => setOpen(true)} aria-label="Chat with Meet Shujaa">
        <span className="meet-widget-launcher-icon"><Bot size={21} /></span>
        <span>Meet Shujaa</span>
        <span className="meet-widget-online-dot" />
      </button>
    </>
  )
}
