import styles from './MemoryJar.module.css'

const memories = [
  { text: 'the way you laugh at your own jokes 😂', color: '#fde8f0', rotate: '-8deg' },
  { text: 'how you check on me when i go quiet 🥺', color: '#d8eef8', rotate: '5deg' },
  { text: 'the random voice notes you send me 🎙️', color: '#ecdff8', rotate: '-4deg' },
  { text: 'when you say sorry first even if it\'s my fault 💚', color: '#c9edd8', rotate: '9deg' },
  { text: 'every single time you made me feel safe 🌟', color: '#fdf0c2', rotate: '-6deg' },
]

export default function MemoryJar() {
  return (
    <section className={styles.section}>
      <h2>little things i never want to forget 🫙</h2>
      <div className={styles.jarWrap}>
        <div className={styles.jar}>
          <div className={styles.lid} />
          <div className={styles.body}>
            {memories.map((m, i) => (
              <div
                key={i}
                className={styles.note}
                style={{ background: m.color, '--r': m.rotate }}
              >
                {m.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
