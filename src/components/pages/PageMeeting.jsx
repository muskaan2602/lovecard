import styles from './Pages.module.css'

function Left() {
  return (
    <div className={styles.page}>
      <div className={styles.tag}>chapter one 🌸</div>
      <h2 className={styles.pageTitle}>the day it all started</h2>

      <div className={styles.polaroid}>
        <div className={styles.polaroidImg}>
          <img src="/love.jpg" alt="us" />
        </div>
        <p>19 · 10 · 2024</p>
      </div>

      <div className={styles.meetingCard}>
        <p className={styles.meetingStory}>
          i still remember the exact moment i saw you. something just felt
          different — like the universe quietly whispered,
        </p>
        <p className={styles.meetingQuote}>"hey, pay attention. this one matters."</p>
      </div>

      <div className={styles.dateStamp}>
        <span>📅</span>
        <span>19 October 2024 — the beginning of us</span>
      </div>
    </div>
  )
}

function Right() {
  return (
    <div className={styles.page}>
      <h3 className={styles.sideTitle}>what i felt that day ✨</h3>

      <div className={styles.memoryGrid}>
        <div className={styles.memoryChip} style={{background:'#fde8f0'}}>🦋 nervous butterflies</div>
        <div className={styles.memoryChip} style={{background:'#ecdff8'}}>😊 your smile</div>
        <div className={styles.memoryChip} style={{background:'#d8eef8'}}>💬 first conversation</div>
        <div className={styles.memoryChip} style={{background:'#c9edd8'}}>✨ something special</div>
        <div className={styles.memoryChip} style={{background:'#fdf0c2'}}>🌟 instant connection</div>
        <div className={styles.memoryChip} style={{background:'#fde8f0'}}>🫀 heart going crazy</div>
      </div>

      <div className={styles.timelineBlock}>
        <div className={styles.timelineItem}>
          <div className={styles.tlDot} />
          <p>saw you for the first time</p>
        </div>
        <div className={styles.timelineItem}>
          <div className={styles.tlDot} />
          <p>couldn't stop thinking about you</p>
        </div>
        <div className={styles.timelineItem}>
          <div className={styles.tlDot} />
          <p>realised you were different</p>
        </div>
        <div className={styles.timelineItem}>
          <div className={styles.tlDot} />
          <p>fell for you, slowly then all at once</p>
        </div>
      </div>

      <p className={styles.meetingFooter}>
        i didn't know it then, but that was the beginning of my favourite story. 💌
      </p>
    </div>
  )
}

export default { Left, Right }
