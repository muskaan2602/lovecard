import { useState, useEffect, useRef } from 'react'
import styles from './Book.module.css'
import PageCover    from './pages/PageCover'
import PageMeeting  from './pages/PageMeeting'
import PageCard     from './pages/PageCard'
import PageMemories from './pages/PageMemories'
import PageFight    from './pages/PageFight'
import PagePlaylist from './pages/PagePlaylist'
import PagePromises from './pages/PagePromises'
import PageGallery  from './pages/PageGallery'
import PageSecret   from './pages/PageSecret'
import PageForever  from './pages/PageForever'

const PAGES = [
  { id: 'cover',    Left: PageCover.Left,    Right: PageCover.Right },
  { id: 'meeting',  Left: PageMeeting.Left,  Right: PageMeeting.Right },
  { id: 'card',     Left: PageCard.Left,     Right: PageCard.Right },
  { id: 'memories', Left: PageMemories.Left, Right: PageMemories.Right },
  { id: 'fight',    Left: PageFight.Left,    Right: PageFight.Right },
  { id: 'playlist', Left: PagePlaylist.Left, Right: PagePlaylist.Right },
  { id: 'promises', Left: PagePromises.Left, Right: PagePromises.Right },
  { id: 'gallery',  Left: PageGallery.Left,  Right: PageGallery.Right },
  { id: 'secret',   Left: PageSecret.Left,   Right: PageSecret.Right },
  { id: 'forever',  Left: PageForever.Left,  Right: PageForever.Right },
]

// Page turn sound using Web Audio API (no file needed)
function playPageTurn() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.15, ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2) * 0.3
    }
    const src = ctx.createBufferSource()
    src.buffer = buf
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.4, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15)
    src.connect(gain)
    gain.connect(ctx.destination)
    src.start()
  } catch (e) {}
}

export default function Book() {
  const [current,   setCurrent]   = useState(0)
  const [flipping,  setFlipping]  = useState(false)
  const [direction, setDirection] = useState('next')
  const [displayed, setDisplayed] = useState(0)
  const [musicOn,   setMusicOn]   = useState(false)
  const audioRef = useRef(null)

  // background music — soft lo-fi tone via Web Audio
  useEffect(() => {
    if (!musicOn) { audioRef.current?.pause(); return }
    // Use a free royalty-free ambient track from a CDN
    if (!audioRef.current) {
      audioRef.current = new Audio('https://cdn.pixabay.com/audio/2022/10/16/audio_12a5a2a3e4.mp3')
      audioRef.current.loop = true
      audioRef.current.volume = 0.25
    }
    audioRef.current.play().catch(() => {})
    return () => audioRef.current?.pause()
  }, [musicOn])

  const goTo = (next) => {
    if (flipping || next === current) return
    playPageTurn()
    setDirection(next > current ? 'next' : 'prev')
    setFlipping(true)
    setTimeout(() => {
      setCurrent(next)
      setDisplayed(next)
      setFlipping(false)
    }, 650)
  }

  const goNext = () => { if (current < PAGES.length - 1) goTo(current + 1) }
  const goPrev = () => { if (current > 0) goTo(current - 1) }

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft')  goPrev()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [current, flipping])

  const { Left, Right } = PAGES[displayed]

  return (
    <div className={styles.scene}>
      {/* Music toggle */}
      <button className={styles.musicBtn} onClick={() => setMusicOn(m => !m)} title="toggle music">
        {musicOn ? '🎵' : '🔇'}
      </button>

      <div className={`${styles.book} ${flipping ? styles[direction] : ''}`}>
        <div className={styles.leftPage}>
          <div className={styles.leftContent}><Left /></div>
        </div>
        <div className={styles.rightPage}>
          <div className={styles.pageContent}><Right /></div>
          <div className={styles.pageNum}>{current + 1} / {PAGES.length}</div>
          <div className={styles.cornerFold} />
        </div>
      </div>

      <div className={styles.nav}>
        <button className={`${styles.navBtn} ${current === 0 ? styles.disabled : ''}`}
          onClick={goPrev} disabled={current === 0}>← prev</button>

        <div className={styles.dots}>
          {PAGES.map((_, i) => (
            <button key={i}
              className={`${styles.dot} ${i === current ? styles.activeDot : ''}`}
              onClick={() => goTo(i)} />
          ))}
        </div>

        <button className={`${styles.navBtn} ${current === PAGES.length - 1 ? styles.disabled : ''}`}
          onClick={goNext} disabled={current === PAGES.length - 1}>next →</button>
      </div>

      <p className={styles.hint}>← → arrow keys or buttons to flip pages</p>
    </div>
  )
}
