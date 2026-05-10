import styles from './FightSection.module.css'

export default function FightSection() {
  return (
    <section className={styles.section}>
      <div className={styles.card}>
        <h2>okay yes we fight 😤</h2>
        <p>We bicker. We argue. We say "fine" when it's definitely not fine.</p>

        <div className={styles.vs}>
          <div className={styles.side}>
            <span>😠</span>
            <p>me, being dramatic</p>
          </div>
          <div className={styles.vsLabel}>VS</div>
          <div className={styles.side}>
            <span>🙄</span>
            <p>you, being stubborn</p>
          </div>
        </div>

        <div className={styles.makeUp}>
          <h3>but then... 💞</h3>
          <p>One look. One sorry. One hug. And it's all gone.</p>
          <p>Because what we have is so much bigger than any argument.</p>
        </div>
      </div>
    </section>
  )
}
