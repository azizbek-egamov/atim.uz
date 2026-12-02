import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GALLERY, VIDEO } from '../data'
import Reveal from './Reveal'
import Rich from './Rich'
import Eyebrow from './Eyebrow'
import Lightbox from './Lightbox'

export default function VideoGallery() {
  const { t } = useTranslation()
  const [zoom, setZoom] = useState(null)

  return (
    <section className="section video-section" id="video">
      <div className="container">
        <div className="video-block">
          <Reveal variant="left" className="video-copy">
            <Eyebrow>{t('video_kicker')}</Eyebrow>
            <h3><Rich k="video_title" /></h3>
            <p>{t('video_text')}</p>
          </Reveal>
          <Reveal variant="right" delay={150} className="video-player-wrap">
            <span className="concept-badge">{t('concept_badge')}</span>
            <video
              controls
              preload="none"
              poster={VIDEO.poster}
              playsInline
              aria-label={t('video_poster_alt')}
              title={t('video_poster_alt')}
            >
              <source src={VIDEO.src} type="video/mp4" />
            </video>
          </Reveal>
        </div>

        <div className="gallery-wrap">
          <Reveal as="h3" className="gallery-title">{t('gallery_title')}</Reveal>
          <div className="gallery">
            {GALLERY.map((g, i) => (
              <Reveal
                as="button"
                variant="zoom"
                delay={i * 110}
                key={g.img}
                className="gallery-item"
                onClick={() => setZoom(i)}
              >
                <img src={g.img} alt={t(g.caption)} loading="lazy" />
                <span>{t(g.caption)}</span>
              </Reveal>
            ))}
          </div>
          <p className="gallery-disclaimer">{t('gallery_disclaimer')}</p>
        </div>
      </div>
      {zoom !== null && (
        <Lightbox
          items={GALLERY.map((g) => ({ img: g.img, caption: t(g.caption) }))}
          index={zoom}
          onIndex={setZoom}
          onClose={() => setZoom(null)}
        />
      )}
    </section>
  )
}
