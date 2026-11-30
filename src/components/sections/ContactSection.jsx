import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { useLanguage } from '../../i18n/LanguageContext'
import './sections.css'

export default function ContactSection() {
  const form = useRef()
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const { t } = useLanguage()

  const sendEmail = (e) => {
    e.preventDefault()
    setStatus('sending')
    emailjs
      .sendForm(
        'service_7llin5s',
        'template_0ldwvrk',
        form.current,
        '_LeUJEz55mAVNq7J6'
      )
      .then(
        () => { setStatus('sent'); e.target.reset() },
        () => setStatus('error')
      )
  }

  return (
    <section className="section" id="contact">
      <div className="section-inner">
        <div className="contact-layout">
          {/* Left */}
          <div>
            <p className="section-label">{t.contact.label}</p>
            <h2 className="contact-heading">
              {t.contact.heading[0]}<br />{t.contact.heading[1]}
            </h2>
            <p className="contact-sub">{t.contact.sub}</p>

            <div className="contact-items">
              <a
                href="mailto:nicolasignacio.sz@gmail.com"
                className="contact-item clickable"
              >
                <div className="contact-icon">✉</div>
                <span>nicolasignacio.sz@gmail.com</span>
              </a>
              <a
                href={`https://api.whatsapp.com/send/?phone=17809959077&text=${encodeURIComponent(t.contact.whatsapp)}`}
                target="_blank"
                rel="noreferrer"
                className="contact-item clickable"
              >
                <div className="contact-icon">💬</div>
                <span>+1 780-9959077</span>
              </a>
              <a
                href="https://www.linkedin.com/in/nicoisz/"
                target="_blank"
                rel="noreferrer"
                className="contact-item clickable"
              >
                <div className="contact-icon">in</div>
                <span>linkedin.com/in/nicoisz</span>
              </a>
            </div>
          </div>

          {/* Right: form */}
          <form className="contact-form" ref={form} onSubmit={sendEmail}>
            <div className="form-group">
              <label className="form-label">{t.contact.name}</label>
              <input
                className="form-input clickable"
                type="text"
                name="name"
                placeholder={t.contact.namePlaceholder}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">{t.contact.email}</label>
              <input
                className="form-input clickable"
                type="email"
                name="email"
                placeholder={t.contact.emailPlaceholder}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">{t.contact.project}</label>
              <textarea
                className="form-textarea clickable"
                name="project"
                placeholder={t.contact.projectPlaceholder}
                required
              />
            </div>
            <button
              type="submit"
              className="form-submit clickable"
              disabled={status === 'sending'}
            >
              {status === 'sending'
                ? t.contact.sending
                : status === 'sent'
                  ? t.contact.sent
                  : t.contact.submit}
            </button>
            {status === 'error' && (
              <p style={{ color: '#ff6b6b', fontSize: '0.8rem', textAlign: 'center' }}>
                {t.contact.error}
              </p>
            )}
          </form>
        </div>

        <p className="portal-hint">{t.contact.hint}</p>
      </div>
    </section>
  )
}
