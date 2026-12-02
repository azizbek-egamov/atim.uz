import { useTranslation } from 'react-i18next'
import Reveal from './Reveal'
import Eyebrow from './Eyebrow'

export default function AiClients() {
  const { t } = useTranslation()

  const targets = [
    t('ai_target_1'),
    t('ai_target_2'),
    t('ai_target_3'),
    t('ai_target_4'),
  ]

  return (
    <section className="section ai-clients" id="ai-clients">
      <div className="container">
        <div className="ai-clients-grid">
          <Reveal variant="left" className="ai-clients-info">
            <Eyebrow>{t('ai_kicker')}</Eyebrow>
            <h2>{t('ai_title')}</h2>
            <p className="ai-lead">{t('ai_lead')}</p>
            <div className="ai-how-card">
              <strong className="ai-how-label">{t('ai_how_label')}</strong>
              <p>{t('ai_how')}</p>
            </div>
            <p className="ai-note">{t('ai_note')}</p>
          </Reveal>

          <Reveal variant="right" delay={150} className="ai-clients-action">
            <h3 className="ai-target-heading">{t('ai_target_title')}</h3>
            <ul className="ai-target-list">
              {targets.map((item, idx) => (
                <li key={idx}>
                  <span className="ai-target-bullet">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="ai-cta-wrap">
              <a
                className="btn btn-gold"
                href={`mailto:info@atim.uz?subject=${encodeURIComponent(t('ai_mailto_subject'))}`}
              >
                {t('ai_cta')} <span>↗</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
