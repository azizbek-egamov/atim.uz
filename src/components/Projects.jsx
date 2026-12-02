import { useTranslation } from 'react-i18next'
import { PROJECTS } from '../data'
import Reveal from './Reveal'
import Rich from './Rich'
import Eyebrow from './Eyebrow'

function EnergyDiagram({ label }) {
  const { t } = useTranslation()
  return (
    <svg
      className="project-diagram"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 360"
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient id="ed-bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#08182b" />
          <stop offset="50%" stopColor="#0c2340" />
          <stop offset="100%" stopColor="#07172e" />
        </linearGradient>
        <linearGradient id="ed-goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c9a45b" />
          <stop offset="100%" stopColor="#e2c47e" />
        </linearGradient>
        <filter id="ed-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <rect width="600" height="360" fill="url(#ed-bgGrad)" />

      <g stroke="#ffffff" strokeOpacity="0.04" strokeWidth="1">
        <line x1="0" y1="60" x2="600" y2="60" />
        <line x1="0" y1="120" x2="600" y2="120" />
        <line x1="0" y1="180" x2="600" y2="180" />
        <line x1="0" y1="240" x2="600" y2="240" />
        <line x1="0" y1="300" x2="600" y2="300" />
        <line x1="100" y1="0" x2="100" y2="360" />
        <line x1="200" y1="0" x2="200" y2="360" />
        <line x1="300" y1="0" x2="300" y2="360" />
        <line x1="400" y1="0" x2="400" y2="360" />
        <line x1="500" y1="0" x2="500" y2="360" />
      </g>

      <text x="300" y="38" fill="#c9a45b" fontFamily="inherit" fontSize="11" fontWeight="700" letterSpacing="2" textAnchor="middle">
        {t('diag_title')}
      </text>

      <path d="M 160 180 L 230 180" stroke="url(#ed-goldGrad)" strokeWidth="2.5" strokeDasharray="6,4" />
      <polygon points="230,176 238,180 230,184" fill="#e2c47e" />

      <path d="M 370 180 L 440 180" stroke="url(#ed-goldGrad)" strokeWidth="2.5" strokeDasharray="6,4" />
      <polygon points="440,176 448,180 440,184" fill="#e2c47e" />

      <path d="M 300 100 L 300 130" stroke="#79a8c6" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="4,3" />
      <polygon points="297,128 300,134 303,128" fill="#79a8c6" />

      <path d="M 300 272 L 300 235" stroke="#79a8c6" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="4,3" />
      <polygon points="297,237 300,231 303,237" fill="#79a8c6" />

      <g transform="translate(60, 130)">
        <rect width="100" height="100" rx="6" fill="#0d2543" stroke="#c9a45b" strokeOpacity="0.4" strokeWidth="1.5" />
        <path
          d="M 50 25 L 34 80 M 50 25 L 66 80 M 40 45 L 60 45 M 36 65 L 64 65 M 34 80 L 66 80 M 43 45 L 57 65 M 57 45 L 43 65"
          stroke="#e2c47e"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="50" cy="24" r="3" fill="#e2c47e" filter="url(#ed-glow)" />
        <text x="50" y="120" fill="#d8e0eb" fontFamily="inherit" fontSize="11" fontWeight="600" textAnchor="middle">
          {t('diag_grid')}
        </text>
      </g>

      <g transform="translate(240, 130)">
        <rect width="120" height="100" rx="6" fill="#102b4a" stroke="#c9a45b" strokeWidth="2" filter="url(#ed-glow)" />
        <rect width="120" height="100" rx="6" fill="#102b4a" stroke="#c9a45b" strokeWidth="1.5" />
        <rect x="25" y="24" width="70" height="50" rx="3" fill="#07172e" stroke="#e2c47e" strokeWidth="1.5" />
        <rect x="33" y="34" width="12" height="30" rx="2" fill="#c9a45b" />
        <rect x="49" y="34" width="12" height="30" rx="2" fill="#c9a45b" />
        <rect x="65" y="34" width="12" height="30" rx="2" fill="#e2c47e" />
        <circle cx="90" cy="30" r="3" fill="#48bb78" />
        <text x="60" y="120" fill="#e2c47e" fontFamily="inherit" fontSize="11" fontWeight="700" textAnchor="middle">
          {t('diag_ups')}
        </text>
      </g>

      <g transform="translate(450, 130)">
        <rect width="100" height="100" rx="6" fill="#0d2543" stroke="#c9a45b" strokeOpacity="0.4" strokeWidth="1.5" />
        <rect x="30" y="22" width="40" height="56" rx="3" fill="#07172e" stroke="#e2c47e" strokeWidth="1.5" />
        <line x1="34" y1="36" x2="66" y2="36" stroke="#c9a45b" strokeWidth="1.5" />
        <line x1="34" y1="50" x2="66" y2="50" stroke="#c9a45b" strokeWidth="1.5" />
        <line x1="34" y1="64" x2="66" y2="64" stroke="#c9a45b" strokeWidth="1.5" />
        <circle cx="38" cy="29" r="2" fill="#48bb78" />
        <circle cx="44" cy="29" r="2" fill="#48bb78" />
        <circle cx="38" cy="43" r="2" fill="#48bb78" />
        <circle cx="44" cy="43" r="2" fill="#48bb78" />
        <circle cx="38" cy="57" r="2" fill="#48bb78" />
        <circle cx="44" cy="57" r="2" fill="#48bb78" />
        <text x="50" y="120" fill="#d8e0eb" fontFamily="inherit" fontSize="11" fontWeight="600" textAnchor="middle">
          {t('diag_hall')}
        </text>
      </g>

      <g transform="translate(208, 58)">
        <rect x="0" y="0" width="184" height="38" rx="4" fill="#091e37" stroke="#79a8c6" strokeOpacity="0.4" strokeWidth="1" />
        <text x="92" y="17" fill="#a0aec0" fontFamily="inherit" fontSize="9.5" fontWeight="600" textAnchor="middle">
          {t('diag_solar')}
        </text>
        <text x="92" y="30" fill="#718096" fontFamily="inherit" fontSize="8.5" textAnchor="middle">
          {t('diag_solar_kw')}
        </text>
      </g>

      <g transform="translate(208, 276)">
        <rect x="0" y="0" width="184" height="38" rx="4" fill="#091e37" stroke="#79a8c6" strokeOpacity="0.4" strokeWidth="1" />
        <text x="92" y="17" fill="#a0aec0" fontFamily="inherit" fontSize="9.5" fontWeight="600" textAnchor="middle">
          {t('diag_genset')}
        </text>
        <text x="92" y="30" fill="#718096" fontFamily="inherit" fontSize="8.5" textAnchor="middle">
          {t('diag_redundancy')}
        </text>
      </g>
    </svg>
  )
}

export default function Projects() {
  const { t } = useTranslation()

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <Eyebrow>{t('projects_kicker')}</Eyebrow>
            <h2><Rich k="projects_title" /></h2>
          </div>
          <p>{t('projects_note')}</p>
        </Reveal>

        <div className="project-grid">
          {PROJECTS.map((p, i) =>
            p.isVisual ? (
              <Reveal as="article" variant="zoom" className={`project-card project-card-${i + 1}`} key={p.id} delay={i * 100}>
                <div className="digital-visual">
                  <div className="digital-ring" />
                  <div className="digital-core">ATIM<span> DIGITAL</span></div>
                  <div className="digital-line" />
                </div>
                <div className="project-content">
                  <span className="project-no">{t(p.noKey)}</span>
                  <h3>{t(p.titleKey)}</h3>
                  <p>{t(p.textKey)}</p>
                  <span className="status">{t(p.statusKey)}</span>
                </div>
              </Reveal>
            ) : (
              <Reveal as="article" className={`project-card project-card-${i + 1}`} key={p.id} delay={i * 100}>
                {p.isDiagram ? (
                  <EnergyDiagram label={t(p.altKey)} />
                ) : (
                  <img src={p.img} alt={t(p.altKey)} loading="lazy" />
                )}
                <div className="project-content">
                  <span className="project-no">{t(p.noKey)}</span>
                  <h3>{t(p.titleKey)}</h3>
                  <p>{t(p.textKey)}</p>
                  <span className="status">{t(p.statusKey)}</span>
                </div>
              </Reveal>
            )
          )}
        </div>
      </div>
    </section>
  )
}
