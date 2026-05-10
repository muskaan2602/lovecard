import styles from './Pages.module.css'

const promises = [
  { icon: '🤝', text: 'i promise to always reach back, no matter how big the fight' },
  { icon: '👂', text: 'i promise to listen, even when i want to be right' },
  { icon: '🌙', text: 'i promise to be your safe place on the hard nights' },
  { icon: '😂', text: 'i promise to always laugh at your jokes (even the bad ones)' },
  { icon: '💪', text: 'i promise to cheer for you louder than anyone else' },
  { icon: '🫂', text: 'i promise to hug you until it fixes everything' },
]

function Left() {
  return (
    <div className={styles.page}>
      <div className={styles.tag}>chapter six 🤝</div>
      <h2 className={styles.pageTitle}>my promises to you</h2>
      <p className={styles.cardSubtitle}>pinky promise, sealed with love 🩷</p>

      <div className={styles.promiseList}>
        {promises.slice(0,3).map((p,i) => (
          <div key={i} className={styles.promiseItem}>
            <span>{p.icon}</span>
            <p>{p.text}</p>
          </div>
        ))}
      </div>

      <div className={styles.promiseSeal}>
        <span>🌸</span>
        <span>pinky promise</span>
        <span>🌸</span>
      </div>
    </div>
  )
}

function Right() {
  return (
    <div className={styles.page}>
      <h3 className={styles.sideTitle}>and i also promise... 💕</h3>

      <div className={styles.promiseList}>
        {promises.slice(3).map((p,i) => (
          <div key={i} className={styles.promiseItem}>
            <span>{p.icon}</span>
            <p>{p.text}</p>
          </div>
        ))}
      </div>

      <div className={styles.promiseLetter}>
        <p>these aren't just words. they're the things i think about when i think about us.</p>
        <p>i want to be someone you can always count on. always. 💌</p>
      </div>
    </div>
  )
}

export default { Left, Right }
