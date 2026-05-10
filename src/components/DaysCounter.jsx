import styles from './DaysCounter.module.css'

const START = new Date('2024-10-19')

export default function DaysCounter() {
  const today = new Date()
  const diff  = Math.floor((today - START) / (1000 * 60 * 60 * 24))

  return (
    <div className={styles.counter}>
      <span className={styles.num}>{diff}</span>
      <span className={styles.label}>days together 💕</span>
    </div>
  )
}
