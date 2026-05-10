import { useState } from 'react'
import styles from './Hero.module.css'

export default function Hero() {
  const [opened, setOpened] = useState(false)

  const handleOpen = () => setOpened(true)

  const scrollDown = () =>
    document.getElementById('reasons')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className={styles.hero}>
      {!opened ? (
        <div className={styles.envelopeWrap} onClick={handleOpen}>
          <div className={styles.flap} />
          <div className={styles.envBody}>💌</div>
          <p className={styles.hint}>click me!</p>
        </div>
      ) : (
        <div className={styles.heroText}>
          <h1>Hey You 🥺</h1>
          <p>Yes, you. The one who drives me absolutely crazy...</p>
          <p>...and I wouldn't have it any other way. 💕</p>
          <button onClick={scrollDown}>See why I love you ↓</button>
        </div>
      )}
    </section>
  )
}
