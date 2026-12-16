import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Bot, Check, LoaderCircle, RotateCcw, Send, Sparkles } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import './MeetShujaa.css'
import './MeetEditorialTheme.css'

const suggestions = [
  'Tell me about Shujaa',
  'What projects has he built?',
  'What technologies does he work with?',
  'How can I hire him?',
]

const initialMessage = {
  role: 'assistant',
  content: "Hey there! I'm Meet Shujaa — your guide to Shujaa Hussain's work. Ask me about his skills, projects, services, or how to work with him.",
}

function MeetShujaa() {
  const [messages, setMessages] = useState([initialMessage])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const endRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, loading])

  async function sendMessage(text = input) {
    const question = text.trim()
    if (!question || loading) return
    if (question.length > 1200) {
      setError('Please keep your question under 1,200 characters.')
      return
    }

    const nextMessages = [...messages, { role: 'user', content: question }]
    setMessages(nextMessages)
    setInput('')
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages.slice(-10) }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'I could not respond just now. Please try again.')
      setMessages(current => [...current, { role: 'assistant', content: data.reply }])
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  function resetChat() {
    setMessages([initialMessage])
    setInput('')
    setError('')
    setLoading(false)
  }

  return (
    <div className="meet-page">
      <header className="meet-topbar">
        <a className="meet-back" href="/" aria-label="Back to portfolio"><ArrowLeft size={17} /> <span>Back to portfolio</span></a>
        <a className="meet-brand" href="/" aria-label="Shujaa Hussain portfolio">
          <span className="meet-brand-mark"><Bot size={19} /></span>
          <span>MEET SHUJAA<span>.</span></span>
        </a>
        <button className="meet-reset" type="button" onClick={resetChat} title="Start a new conversation"><RotateCcw size={16} /><span>New chat</span></button>
      </header>

      <main className="meet-layout">
        <aside className="meet-intro">
          <div className="meet-kicker"><span className="meet-live-dot" /> PERSONAL AI ASSISTANT</div>
          <h1>Get to know<br /><span>Shujaa.</span></h1>
          <p className="meet-description">Think of this as a guided tour of my work, without the awkward small talk. Ask about projects, tools, or what working together could look like.</p>
          <div className="meet-profile">
            <div className="meet-avatar">SH</div>
            <div><strong>Syed Shujaa Hussain</strong><span>Full-Stack Web Developer</span></div>
          </div>
          <div className="meet-facts">
            <div><span>01</span><b>Frontend + backend</b></div>
            <div><span>02</span><b>Web apps & business websites</b></div>
            <div><span>03</span><b>Remote collaboration</b></div>
          </div>
          <div className="meet-socials">
            <a href="https://github.com/Shujaa396" target="_blank" rel="noreferrer"><FaGithub size={16} /> GitHub <ArrowUpRight size={13} /></a>
            <a href="https://linkedin.com/in/syed-shujaa-hussain-69113b289" target="_blank" rel="noreferrer"><FaLinkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
          </div>
          <p className="meet-disclaimer">This assistant answers questions about Shujaa's public professional profile only.</p>
        </aside>

        <section className="meet-chat" aria-label="Chat with Meet Shujaa">
          <div className="meet-chat-head">
            <div className="meet-chat-identity">
              <div className="meet-chat-icon"><Sparkles size={18} /></div>
              <div><strong>Meet Shujaa</strong><span><i /> Online · Portfolio assistant</span></div>
            </div>
            <span className="meet-private-label"><Check size={13} /> Profile-based answers</span>
          </div>

          <div className="meet-messages" aria-live="polite">
            <div className="meet-date-label">YOUR CONVERSATION</div>
            {messages.map((message, index) => (
              <div className={'meet-message-row ' + (message.role === 'user' ? 'is-user' : 'is-assistant')} key={index}>
                {message.role === 'assistant' && <div className="meet-message-avatar"><Bot size={15} /></div>}
                <div className="meet-message">
                  <span className="meet-message-name">{message.role === 'user' ? 'YOU' : 'MEET SHUJAA'}</span>
                  <p>{message.content}</p>
                </div>
              </div>
            ))}
            {loading && <div className="meet-message-row is-assistant"><div className="meet-message-avatar"><Bot size={15} /></div><div className="meet-typing"><LoaderCircle size={15} /> Thinking through that…</div></div>}
            <div ref={endRef} />
          </div>

          {messages.length === 1 && (
            <div className="meet-suggestions">
              <span>TRY ASKING</span>
              <div>{suggestions.map(item => <button key={item} type="button" onClick={() => sendMessage(item)} disabled={loading}>{item}<ArrowUpRight size={13} /></button>)}</div>
            </div>
          )}

          {error && <p className="meet-error" role="alert">{error}</p>}
          <form className="meet-composer" onSubmit={event => { event.preventDefault(); sendMessage() }}>
            <label className="sr-only" htmlFor="meet-question">Ask a question about Shujaa</label>
            <textarea
              id="meet-question"
              ref={inputRef}
              value={input}
              onChange={event => setInput(event.target.value)}
              onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); sendMessage() } }}
              placeholder="Ask me about Shujaa's work…"
              rows={1}
              maxLength={1200}
              disabled={loading}
            />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Send message"><Send size={17} /></button>
          </form>
          <div className="meet-composer-note"><span>ENTER TO SEND</span><span>SHIFT + ENTER FOR NEW LINE</span><span>{input.length}/1200</span></div>
        </section>
      </main>
      <footer className="meet-footer"><span>© {new Date().getFullYear()} Shujaa Hussain</span><a href="/">Explore the full portfolio <ArrowUpRight size={13} /></a></footer>
    </div>
  )
}

export default MeetShujaa
