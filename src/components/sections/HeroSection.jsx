import { useLanguage } from '../../i18n/LanguageContext'
import { LANGUAGES } from '../../i18n/translations'
import Flag from '../ui/Flag'
import './sections.css'

export default function HeroSection() {
  const { lang, setLang, t } = useLanguage()

  const scrollToContact = () => {
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="section" id="hero">
      <div className="section-inner" style={{ textAlign: 'center' }}>
        <p className="hero-eyebrow">{t.hero.eyebrow}</p>

        <h1 className="hero-title">
          Nico Silva
          <span>Zuniga</span>
        </h1>

        <div className="hero-language clickable">
          <span className="hero-language-label">{t.hero.speak}</span>
          <div className="hero-language-flags">
            {LANGUAGES.map(({ code, name }) => (
              <button
                key={code}
                type="button"
                className={`lang-btn${lang === code ? ' active' : ''}`}
                onClick={() => setLang(code)}
                aria-label={name}
                aria-pressed={lang === code}
                title={name}
              >
                <Flag code={code} />
              </button>
            ))}
          </div>
        </div>

        <p className="hero-subtitle">{t.hero.subtitle}</p>

        <button className="hero-cta clickable" onClick={scrollToContact}>
          <span>{t.hero.cta}</span>
          <span style={{ fontSize: '1rem' }}>→</span>
        </button>

        <div className="hero-social">
          <a
            className="clickable"
            href="https://github.com/nicoisz"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <i className="bx bxl-github" style={{ fontSize: '1.4rem' }} />
          </a>
          <a
            className="clickable"
            href="https://www.linkedin.com/in/nicoisz/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <i className="bx bxl-linkedin" style={{ fontSize: '1.4rem' }} />
          </a>
        </div>
      </div>

      <div className="scroll-hint">
        <div className="scroll-hint-line" />
        <span>{t.hero.scroll}</span>
      </div>
    </section>
  )
}
