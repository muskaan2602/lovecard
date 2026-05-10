import styles from './Pages.module.css'
import DaysCounter from '../DaysCounter'

function Left() {
  return (
    <div className={styles.page}>
      <div className={styles.tag}>chapter seven 💍</div>
      <h2 className={styles.pageTitle}>i choose you, kanhiya.</h2>

      <div className={styles.foreverHeart}>💕</div>

      <div className={styles.foreverVow}>
        <p>not because it's always easy.</p>
        <p>not because we never fight.</p>
        <p>but because even on the hardest days —</p>
        <p className={styles.foreverBold}>you are still the person i want beside me.</p>
      </div>

      <div className={styles.foreverDivider}>✦ ✦ ✦</div>

      <div className={styles.foreverPromise}>
        <p>i promise to choose you. every morning. every argument. every time.</p>
        <p>forever and then some. 🌙</p>
      </div>
    </div>
  )
}

function Right() {
  return (
    <div className={`${styles.page} ${styles.foreverRight}`}>
      <h3 className={styles.sideTitle}>so here's the thing... 🌸</h3>

      <p className={styles.foreverClosing}>
        we're not perfect. we never will be. but we're perfectly us — and that's
        everything i ever wanted.
      </p>

      <DaysCounter />

      <div className={styles.foreverGrid}>
        <div className={styles.foreverTile} style={{background:'#fde8f0'}}>
          <span>😤</span><p>we fight</p>
        </div>
        <div className={styles.foreverTile} style={{background:'#c9edd8'}}>
          <span>💞</span><p>we make up</p>
        </div>
        <div className={styles.foreverTile} style={{background:'#ecdff8'}}>
          <span>😂</span><p>we laugh</p>
        </div>
        <div className={styles.foreverTile} style={{background:'#d8eef8'}}>
          <span>🫂</span><p>we hold on</p>
        </div>
      </div>

      <div className={styles.foreverSignature}>
        <span>with my whole heart 💌</span>
        <div className={styles.foreverEmojis}>
          {['💕','🌸','✨','🥰','✨','🌸','💕'].map((e,i) => (
            <span key={i} style={{animationDelay:`${i*0.18}s`}}>{e}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default { Left, Right }
