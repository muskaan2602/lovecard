import styles from './Pages.module.css'

const reasons = [
  { icon: '🤣', text: 'you laugh at your own jokes and it\'s genuinely the cutest thing' },
  { icon: '🫂', text: 'your hugs feel like the safest place on earth' },
  { icon: '🧠', text: 'you\'re annoyingly smart and i love it so much' },
  { icon: '🌙', text: 'late night talks with you are my favourite thing' },
  { icon: '💪', text: 'you make me want to be better every single day' },
  { icon: '👀', text: 'the way you look at me like i\'m something special' },
]

const moreReasons = [
  { icon: '🎵', text: 'your taste in music is actually perfect' },
  { icon: '😤', text: 'even when you\'re annoying, you\'re adorable' },
  { icon: '🌟', text: 'you believe in me more than i believe in myself' },
]

function Left() {
  return (
    <div className={styles.page}>
      <div className={styles.tag}>chapter two 💖</div>
      <h2 className={styles.pageTitle}>reasons i love you</h2>
      <p className={styles.cardSubtitle}>a non-exhaustive list, obviously 😌</p>

      <div className={styles.reasonsList}>
        {reasons.map((r, i) => (
          <div key={i} className={styles.reasonRow}>
            <span className={styles.reasonIcon}>{r.icon}</span>
            <span className={styles.reasonText}>{r.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Right() {
  return (
    <div className={styles.page}>
      <h3 className={styles.sideTitle}>and also... 🌸</h3>

      <div className={styles.reasonsList}>
        {moreReasons.map((r, i) => (
          <div key={i} className={styles.reasonRow}>
            <span className={styles.reasonIcon}>{r.icon}</span>
            <span className={styles.reasonText}>{r.text}</span>
          </div>
        ))}
      </div>

      <div className={styles.loveCounter}>
        <div className={styles.counterBox}>
          <span className={styles.counterNum}>∞</span>
          <span className={styles.counterLabel}>reasons i love you</span>
        </div>
        <div className={styles.counterBox}>
          <span className={styles.counterNum}>1</span>
          <span className={styles.counterLabel}>person i want</span>
        </div>
      </div>

      <div className={styles.cardNote}>
        <span>💌</span>
        <p>there are a million more where that came from. i just ran out of space on this page.</p>
      </div>
    </div>
  )
}

export default { Left, Right }
