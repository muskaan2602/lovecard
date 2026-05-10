import styles from './FinalMessage.module.css'

const emojis = ['💕', '🌸', '✨', '🥰', '✨', '🌸', '💕']

export default function FinalMessage() {
  return (
    <section className={styles.section}>
      <div className={styles.card}>
        <div className={styles.hearts}>💕</div>
        <h2>so here's the thing...</h2>
        <p>We're not perfect. We never will be.</p>
        <p>But you're my person. My annoying, wonderful, irreplaceable person.</p>
        <p>And I'd choose you. Every time. Even after every fight.</p>
        <p>Especially after every fight.</p>
        <div className={styles.signature}>with all my love 💌</div>
        <div className={styles.emojiRow}>
          {emojis.map((e, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.2}s` }}>{e}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
