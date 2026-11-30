import { useState, useEffect } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import './Navigation.css'

const SECTION_IDS = ['hero', 'about', 'tech', 'projects', 'contact']

export default function Navigation() {
  const [active, setActive] = useState('hero')
  const { t } = useLanguage()

  const labels = {
    hero: t.nav.home,
    about: t.nav.about,
    tech: t.nav.tech,
    projects: t.nav.projects,
    contact: t.nav.contact,
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { threshold: 0.4 }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className="nav">
        <button className="nav-logo" onClick={() => scrollTo('hero')}>NS</button>
        <ul className="nav-links">
          {SECTION_IDS.map((id) => (
            <li key={id}>
              <button
                className={`nav-link${active === id ? ' active' : ''}`}
                onClick={() => scrollTo(id)}
              >
                {labels[id]}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="nav-dots">
        {SECTION_IDS.map((id) => (
          <li key={id}>
            <button
              className={`nav-dot-btn${active === id ? ' active' : ''}`}
              onClick={() => scrollTo(id)}
              aria-label={labels[id]}
            />
          </li>
        ))}
      </ul>
    </>
  )
}
