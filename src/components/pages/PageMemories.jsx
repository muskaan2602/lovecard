import styles from './Pages.module.css'

const jarNotes = [
  { text: 'the way you laugh at your own jokes 😂', color: '#fde8f0', r: '-7deg' },
  { text: 'how you check on me when i go quiet 🥺', color: '#d8eef8', r: '5deg' },
  { text: 'random voice notes you send me 🎙️', color: '#ecdff8', r: '-4deg' },
  { text: 'when you say sorry first 💚', color: '#c9edd8', r: '8deg' },
  { text: 'every time you made me feel safe 🌟', color: '#fdf0c2', r: '-5deg' },
  { text: 'the way you say my name 🩷', color: '#fde8f0', r: '4deg' },
]

function Left() {
  return (
    <div className={styles.page}>
      <div className={styles.tag}>chapter three 🫙</div>
      <h2 className={styles.pageTitle}>little things i never want to forget</h2>

      <div className={styles.jarWrap}>
        <div className={styles.jar}>
          <div className={styles.jarLid} />
          <div className={styles.jarBody}>
            {jarNotes.map((n, i) => (
              <div key={i} className={styles.jarNote}
                style={{ background: n.color, '--r': n.r }}>
                {n.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Right() {
  return (
    <div className={styles.page}>
      <h3 className={styles.sideTitle}>my favourite us-moments 🌷</h3>

      <div className={styles.momentsList}>
        <div className={styles.momentCard} style={{background:'#fde8f0'}}>
          <span>🌙</span>
          <div>
            <strong>late night calls</strong>
            <p>when we talk about everything and nothing until 3am</p>
          </div>
        </div>
        <div className={styles.momentCard} style={{background:'#ecdff8'}}>
          <span>😂</span>
          <div>
            <strong>inside jokes</strong>
            <p>the ones only we understand and laugh about for days</p>
          </div>
        </div>
        <div className={styles.momentCard} style={{background:'#c9edd8'}}>
          <span>🫂</span>
          <div>
            <strong>comfortable silence</strong>
            <p>just being near you feels like enough</p>
          </div>
        </div>
        <div className={styles.momentCard} style={{background:'#d8eef8'}}>
          <span>🎵</span>
          <div>
            <strong>our songs</strong>
            <p>every song that now reminds me of you</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default { Left, Right }
