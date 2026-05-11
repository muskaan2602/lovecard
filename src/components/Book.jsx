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

// Each spread has a Left and Right panel
const SPREADS = [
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

// On mobile each spread becomes 2 single pages: [Left, Right]
function buildMobilePages(spreads) {
  const pages = []
  spreads.forEach(s => {
    pages.push({ id: s.id + '-L', Component: s.Left,  side: 'left' })
    pages.push({ id: s.id + '-R', Component: s.Right, side: 'right' })
  })
  return pages
}

const MOBILE_PAGES = buildMobilePages(SPREADS)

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

function useIsMobile() {
  const [mobile, setMobile] = useState(window.innerWidth <= 700)
  useEffect(() => {
    const handler = () => setMobile(window.innerWidth <= 700)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return mobile
}

export default function Book() {
  const isMobile = useIsMobile()

  // Desktop state (spread index)
  const [spreadIdx,  setSpreadIdx]  = useState(0)
  // Mobile state (single page index)
  const [mobileIdx,  setMobileIdx]  = useState(0)

  const [flipping,  setFlipping]  = useState(false)
  const [direction, setDirection] = useState('next')
  const [displayed, setDisplayed] = useState({ spread: 0, mobile: 0 })

  const [musicOn, setMusicOn] = useState(false)
  const audioRef = useRef(null)

  const totalSpreads = SPREADS.length
  const totalMobile  = MOBILE_PAGES.length

  const current = isMobile ? mobileIdx  : spreadIdx
  const total   = isMobile ? totalMobile : totalSpreads

  const goTo = (next) => {
    if (flipping || next === current) return
    playPageTurn()
    setDirection(next > current ? 'next' : 'prev')
    setFlipping(true)
    setTimeout(() => {
      if (isMobile) {
        setMobileIdx(next)
        setDisplayed(d => ({ ...d, mobile: next }))
      } else {
        setSpreadIdx(next)
        setDisplayed(d => ({ ...d, spread: next }))
      }
      setFlipping(false)
    }, 650)
  }

  const goNext = () => { if (current < total - 1) goTo(current + 1) }
  const goPrev = () => { if (current > 0) goTo(current - 1) }

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft')  goPrev()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [current, flipping, isMobile])

  useEffect(() => {
    if (!musicOn) { audioRef.current?.pause(); return }
    if (!audioRef.current) {
      audioRef.current = new Audio('https://cdn.pixabay.com/audio/2022/10/16/audio_12a5a2a3e4.mp3')
      audioRef.current.loop = true
      audioRef.current.volume = 0.25
    }
    audioRef.current.play().catch(() => {})
    return () => audioRef.current?.pause()
  }, [musicOn])

  // ── Mobile render ──
  if (isMobile) {
    const { Component, side } = MOBILE_PAGES[displayed.mobile]
    return (
      <div className={styles.scene}>
        <button className={styles.musicBtn} onClick={() => setMusicOn(m => !m)}>
          {musicOn ? '🎵' : '🔇'}
        </button>

        <div className={`${styles.mobilePage} ${flipping ? styles[direction] : ''}`}>
          <div className={`${styles.mobileContent} ${side === 'left' ? styles.mobileLeft : styles.mobileRight}`}>
            <Component />
          </div>
          <div className={styles.pageNum}>{displayed.mobile + 1} / {totalMobile}</div>
          <div className={styles.cornerFold} />
        </div>

        <div className={styles.nav}>
          <button className={`${styles.navBtn} ${current === 0 ? styles.disabled : ''}`}
            onClick={goPrev} disabled={current === 0}>← prev</button>
          <div className={styles.dots}>
            {MOBILE_PAGES.map((_, i) => (
              <button key={i}
                className={`${styles.dot} ${i === current ? styles.activeDot : ''}`}
                onClick={() => goTo(i)} />
            ))}
          </div>
          <button className={`${styles.navBtn} ${current === total - 1 ? styles.disabled : ''}`}
            onClick={goNext} disabled={current === total - 1}>next →</button>
        </div>

        <p className={styles.hint}>← → arrow keys or buttons to flip</p>
      </div>
    )
  }

  // ── Desktop render ──
  const { Left, Right } = SPREADS[displayed.spread]
  return (
    <div className={styles.scene}>
      <button className={styles.musicBtn} onClick={() => setMusicOn(m => !m)}>
        {musicOn ? '🎵' : '🔇'}
      </button>

      <div className={`${styles.book} ${flipping ? styles[direction] : ''}`}>
        <div className={styles.leftPage}>
          <div className={styles.leftContent}><Left /></div>
        </div>
        <div className={styles.rightPage}>
          <div className={styles.pageContent}><Right /></div>
          <div className={styles.pageNum}>{displayed.spread + 1} / {totalSpreads}</div>
          <div className={styles.cornerFold} />
        </div>
      </div>

      <div className={styles.nav}>
        <button className={`${styles.navBtn} ${current === 0 ? styles.disabled : ''}`}
          onClick={goPrev} disabled={current === 0}>← prev</button>
        <div className={styles.dots}>
          {SPREADS.map((_, i) => (
            <button key={i}
              className={`${styles.dot} ${i === current ? styles.activeDot : ''}`}
              onClick={() => goTo(i)} />
          ))}
        </div>
        <button className={`${styles.navBtn} ${current === total - 1 ? styles.disabled : ''}`}
          onClick={goNext} disabled={current === total - 1}>next →</button>
      </div>

      <p className={styles.hint}>← → arrow keys or buttons to flip pages</p>
    </div>
  )
}
