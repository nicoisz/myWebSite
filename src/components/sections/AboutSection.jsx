import { useLanguage } from '../../i18n/LanguageContext'
import './sections.css'

export default function AboutSection() {
  const { t } = useLanguage()

  return (
    <section className="section" id="about">
      <div className="section-inner">
        <div className="about-layout">
          {/* Left col: bio */}
          <div>
            <p className="about-label">{t.about.label}</p>
            <h2 className="about-heading">
              {t.about.heading[0]}<br />{t.about.heading[1]}
            </h2>
            <p className="about-bio">{t.about.bio}</p>

            <div className="about-stats">
              {t.about.stats.map((stat) => (
                <div className="stat-card" key={stat.label}>
                  <span className="stat-number">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <a
              className="about-cv-btn clickable"
              href="/Resume_Nicolas_Silva_Z.pdf"
              download
            >
              <i className="bx bx-download" />
              {t.about.cv}
            </a>
          </div>

          {/* Right col: services */}
          <div className="about-services">
            {t.about.services.map((s, i) => (
              <div className="service-card" key={i}>
                <p className="service-title">{s.title}</p>
                <p className="service-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
