import styles from './Reasons.module.css'

const reasons = [
  { icon: '😤', text: 'Even when we fight, you still make sure I\'m okay. That\'s everything.' },
  { icon: '🤣', text: 'You make me laugh harder than anyone else ever could.' },
  { icon: '🫂', text: 'Your hugs feel like home. Every single time.' },
  { icon: '🧠', text: 'You\'re so smart it\'s actually annoying. But also really attractive.' },
  { icon: '💪', text: 'You push me to be better without even trying.' },
  { icon: '🌙', text: 'Late night talks with you are my favourite thing in the world.' },
]

export default function Reasons() {
  return (
    <section className={styles.section} id="reasons">
      <h2>reasons i love you <span>🌸</span></h2>
      <div className={styles.grid}>
        {reasons.map((r, i) => (
          <div className={styles.card} key={i} style={{ '--delay': `${i * 0.1}s` }}>
            <div className={styles.icon}>{r.icon}</div>
            <p>{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
