import { useState } from 'react'
import { useLang } from '../LangContext'
import { useReveal } from '../hooks/useReveal'
import MagneticBtn from './MagneticBtn'
import './Contact.css'

const TO = 'Lhagvajavproo@gmail.com'

export default function Contact() {
  const { t } = useLang()
  const c = t.contact
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  // idle | sending | sent | error
  const [status, setStatus] = useState('idle')
  const [trap, setTrap] = useState('') // hidden field only bots fill in
  const [line1, line2] = c.title.split('\n')
  const cardRef = useReveal({ threshold: 0.08 })

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const mailto = `mailto:${TO}?subject=${encodeURIComponent('Project from ' + form.name)}&body=${encodeURIComponent(form.message + '\n\nFrom: ' + form.email)}`

  // Sends the message straight to the inbox through FormSubmit, so the
  // visitor does not need an email app. If that fails, the error state
  // offers the old mailto link instead.
  const onSubmit = async e => {
    e.preventDefault()
    if (status === 'sending') return
    if (trap) { setStatus('sent'); return }
    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${TO}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio: ${form.name}`,
          _replyto: form.email,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || String(data.success) === 'false') throw new Error(data.message || 'send failed')
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-card reveal-fade-up" ref={cardRef}>
          <div className="section-header centered">
            <div className="section-pill">{c.label}</div>
            <h2 className="section-title-serif">{line1}<br />{line2}</h2>
          </div>

          {status === 'sent' ? (
            <p className="contact-success" role="status">{c.success}</p>
          ) : (
            <form className="contact-form" onSubmit={onSubmit}>
              <div className="form-row">
                <div className="form-field">
                  <label>{c.name}</label>
                  <input name="name" type="text" placeholder={c.namePh + ' *'} value={form.name} onChange={onChange} required />
                </div>
                <div className="form-field">
                  <label>{c.email}</label>
                  <input name="email" type="email" placeholder={c.emailPh + ' *'} value={form.email} onChange={onChange} required />
                </div>
              </div>
              <div className="form-field">
                <label>{c.msg}</label>
                <textarea name="message" rows={5} placeholder={c.msgPh + ' *'} value={form.message} onChange={onChange} required />
              </div>
              <input
                className="form-trap" name="_honey" type="text" tabIndex={-1} autoComplete="off"
                aria-hidden="true" value={trap} onChange={e => setTrap(e.target.value)}
              />
              {status === 'error' && (
                <p className="contact-error" role="alert">
                  {c.error} <a href={mailto}>{c.errorLink}</a>
                </p>
              )}
              <div className="form-submit">
                <MagneticBtn className="outline-btn" type="submit" disabled={status === 'sending'}>
                  <span className="btn-text">{status === 'sending' ? c.sending : c.submit}</span>
                  <span className="btn-arrow">↗</span>
                </MagneticBtn>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
