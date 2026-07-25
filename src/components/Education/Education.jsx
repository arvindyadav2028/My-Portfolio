import { EXPERIENCE_DATA, PORTFOLIO_DATA, CERTIFICATIONS_DATA, EDUCATION_DATA } from '../../utils/constants';
import './Education.css';

// ─── ExperienceSection (experience.component) ─────────────────────────────────
export function ExperienceSection() {
  return (
    <section className="experience-section">
      <div className="row">
        <div className="col-md-12">
          <h2 className="exp-title common-heading">journey through code &amp; design</h2>
        </div>
      </div>

      {EXPERIENCE_DATA.map(exp => (
        <div key={exp.id} className="row">
          <div className="col-md-4">
            <span className="company-logo">
              <a href={exp.url} target="_blank" rel="noreferrer">
                <img src={exp.logo} alt={exp.logoAlt} />
              </a>
            </span>
          </div>
          <div className="col-md-8">
            <div className="exp-box">
              <div className="row">
                <div className="col-md-4">
                  <header className="mt-1">{exp.period}</header>
                </div>
                <div className="col-md-8">
                  <article className="company-details">
                    <h3>
                      <div>
                        <a className="post" href={exp.url} target="_blank"
                          rel="noreferrer noopener">
                          <span></span>
                          <span>{exp.role}.
                            <span className="inline-block"> {exp.company}
                              <span className="company-links">
                                <img src="assets/images/external-link.png" alt="external link" />
                              </span>
                            </span>
                          </span>
                        </a>
                      </div>
                    </h3>
                    <p className="detail-text">
                      {exp.description}
                      <span className="responsibilities">Responsibilities</span>
                      {exp.responsibilities}
                    </p>
                    <ul className="used-tech mt-2" aria-label="Technologies used">
                      {exp.techs.map(t => (
                        <li key={t} className="mt-2"><div className="tech">{t}</div></li>
                      ))}
                    </ul>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

// ─── PortfolioSection (portfolio.component) ───────────────────────────────────
export function PortfolioSection() {
  return (
    <section className="portfolio-section">
      <div className="row">
        <div className="col-md-12">
          <h2 className="common-heading">my project showcase</h2>
        </div>
      </div>
      <div className="row">
        <div className="col-md-12">
          {PORTFOLIO_DATA.map(proj => (
            <div key={proj.id} className={`project-card${proj.className ? ' ' + proj.className : ''}`}>
              <div className="row">
                <div className="col-md-3">
                  <div className="tech-card">
                    <ul>
                      {proj.techs.map(t => (
                        <li key={t}><span className="tech-proj">{t}</span></li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="project-details-info">
                    <h3>{proj.title}</h3>
                    <p>{proj.description}</p>
                  </div>
                </div>
                <div className="col-md-5">
                  <div className="projectinfo-card">
                    <img className="default-img" src={proj.defaultImg} alt={proj.title} />
                    <img className="onhover-img"  src={proj.hoverImg}   alt={proj.title} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CertificationsSection ────────────────────────────────────────────────────
export function CertificationsSection() {
  return (
    <section className="certifications-section">
      <div className="row">
        <div className="col-md-12">
          <h2 className="exp-title common-heading">Certifications &amp; Achievements</h2>
        </div>
      </div>
      <div className="row certs-grid">
        {CERTIFICATIONS_DATA.map(cert => (
          <div key={cert.id} className="col-md-6">
            <div className="cert-card" style={{ borderLeft: `4px solid ${cert.color}` }}>
              <div className="cert-header">
                <div className="cert-issuer-dot" style={{ background: cert.color }}></div>
                <span className="cert-issuer">{cert.issuer}</span>
                <span className="cert-date">{cert.date}</span>
              </div>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-credid">Certificate No: {cert.credId}</p>
              {cert.pdf && (
                <a className="cert-view-btn" href={cert.pdf} target="_blank" rel="noreferrer">
                  View Certificate ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}