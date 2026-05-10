import styles from './Pages.module.css'
import DaysCounter from '../DaysCounter'

function Left() {
  return (
    <div className={`${styles.page} ${styles.coverLeft}`}>
      <div className={styles.coverSpineTitle}>our little love story</div>
      <div className={styles.coverSpineEmojis}>
        {['🌸','💕','✨','🌷','💝','🌸','💕','✨'].map((e,i) => (
          <span key={i} style={{animationDelay:`${i*0.3}s`}}>{e}</span>
        ))}
      </div>
      <div className={styles.coverEdition}>vol. 1 &nbsp;·&nbsp; forever edition</div>
    </div>
  )
}

function Right() {
  return (
    <div className={`${styles.page} ${styles.coverRight}`}>
      <div className={styles.coverRose}>🌹</div>
      <h1 className={styles.coverTitle}>for kanhiya 💕</h1>
      <p className={styles.coverSub}>a little magazine made with my whole heart, just for you 🌸</p>
      <div className={styles.coverDivider}>✦ ✦ ✦</div>
      <DaysCounter />
      <div className={styles.coverMeta}>
        <span>special edition</span>
        <span>·</span>
        <span>made with love</span>
        <span>·</span>
        <span>just for you</span>
      </div>
      <div className={styles.coverSticker}>
        <span>🥰</span>
        <span>open your heart & turn the page</span>
      </div>
      <p className={styles.coverHint}>↓ flip to begin our story</p>
    </div>
  )
}

export default { Left, Right }
