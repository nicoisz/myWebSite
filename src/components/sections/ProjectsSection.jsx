import { useLanguage } from '../../i18n/LanguageContext'
import './sections.css'

export default function ProjectsSection() {
  const { t } = useLanguage()

  return (
    <section className="section" id="projects">
      <div className="section-inner">
        <p className="section-label">{t.projects.label}</p>
        <h2 className="section-heading">
          {t.projects.heading[0]}<br />{t.projects.heading[1]}
        </h2>
        <p className="section-desc">{t.projects.desc}</p>
      </div>
    </section>
  )
}
