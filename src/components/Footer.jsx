import { useTranslation } from 'react-i18next'
import { NAV } from '../data'
import { Brand } from './Header'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Brand className="footer-brand" />
        <nav className="footer-nav">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{t(n.key)}</a>)}
        </nav>
        <a href="#home" className="back-top">↑ {t('top')}</a>
      </div>
      <div className="container footer-legal">
        <div className="footer-line1">
          <span>{t('footer_copyright', { year: YEAR })}</span>
        </div>
        <div className="footer-line2">
          <small>{t('footer_disclaimer')}</small>
        </div>
      </div>
    </footer>
  )
}
