import { useLanguage } from '../../i18n/LanguageContext'
import './sections.css'

export default function TechSection() {
  const { t } = useLanguage()

  return (
    <section className="section" id="tech">
      <div className="section-inner">
        <p className="section-label">{t.tech.label}</p>
        <h2 className="section-heading">
          {t.tech.heading[0]}<br />{t.tech.heading[1]}
        </h2>
        <p className="section-desc">{t.tech.desc}</p>

        <div className="tech-hint">
          <div className="tech-hint-dot" />
          <span>{t.tech.hint}</span>
        </div>
      </div>
    </section>
  )
}
