import { useState } from 'react'
import styles from './Pages.module.css'

const photos = [
  { src: '/love.jpg',   caption: 'us 💕' },
  { src: '/love2.jpg',  caption: 'my favourite 🌸' },
  { src: '/love3.jpg',  caption: 'this one 🥺' },
  { src: '/love4.jpg',  caption: 'always 💝' },
  { src: '/love5.jpg',  caption: 'hehe ✨' },
  { src: '/love6.jpg',  caption: 'cuties 🌷' },
  { src: '/love7.jpg',  caption: 'remember this? 😊' },
  { src: '/love8.jpg',  caption: 'my person 💞' },
  { src: '/love9.jpg',  caption: 'forever 🌙' },
  { src: '/love10.jpg', caption: 'i love you 💌' },
]

function Lightbox({ photo, onClose, onPrev, onNext }) {
  if (!photo) return null
  return (
    <div className={styles.lightboxOverlay} onClick={onClose}>
      <div className={styles.lightboxCard} onClick={e => e.stopPropagation()}>
        <button className={styles.lightboxClose} onClick={onClose}>✕</button>
        <button className={styles.lightboxPrev} onClick={onPrev}>‹</button>
        <img src={photo.src} alt={photo.caption} className={styles.lightboxImg} />
        <button className={styles.lightboxNext} onClick={onNext}>›</button>
        <p className={styles.lightboxCaption}>{photo.caption}</p>
      </div>
    </div>
  )
}

function GalleryGrid({ items, offset = 0 }) {
  const [active, setActive] = useState(null)

  const open  = (i) => setActive(i)
  const close = ()  => setActive(null)
  const prev  = ()  => setActive(i => (i - 1 + items.length) % items.length)
  const next  = ()  => setActive(i => (i + 1) % items.length)

  return (
    <>
      <div className={styles.galleryGrid}>
        {items.map((p, i) => (
          <div
            key={i}
            className={styles.galleryItem}
            style={{ '--gr': i % 2 === 0 ? '-2deg' : '2deg', cursor: 'pointer' }}
            onClick={() => open(i)}
          >
            <img src={p.src} alt={p.caption} />
            <p>{p.caption}</p>
            <span className={styles.galleryZoom}>🔍</span>
          </div>
        ))}
      </div>

      {active !== null && (
        <Lightbox
          photo={items[active]}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  )
}

function Left() {
  return (
    <div className={styles.page}>
      <div className={styles.tag}>gallery 📸</div>
      <h2 className={styles.pageTitle}>our moments</h2>
      <p className={styles.cardSubtitle}>tap any photo to open it 🌸</p>
      <GalleryGrid items={photos.slice(0, 5)} />
    </div>
  )
}

function Right() {
  return (
    <div className={styles.page}>
      <h3 className={styles.sideTitle}>captured in time ✨</h3>
      <GalleryGrid items={photos.slice(5)} />
      <div className={styles.galleryNote}>
        <span>💌</span>
        <p>every photo with you is my favourite photo.</p>
      </div>
    </div>
  )
}

export default { Left, Right }
