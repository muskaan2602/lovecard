import styles from './Pages.module.css'

function Left() {
  return (
    <div className={styles.page}>
      <div className={styles.tag}>chapter four 😤</div>
      <h2 className={styles.pageTitle}>yes, we fight.</h2>
      <p className={styles.fightIntro}>we bicker. we argue. we say "fine" when it's definitely not fine.</p>

      <div className={styles.fightVs}>
        <div className={styles.fightSide}>
          <span>😠</span>
          <p>me</p>
          <small>being dramatic</small>
        </div>
        <div className={styles.fightVsLabel}>VS</div>
        <div className={styles.fightSide}>
          <span>🙄</span>
          <p>you</p>
          <small>being stubborn</small>
        </div>
      </div>

      <div className={styles.fightList}>
        <p className={styles.fightItem}>😤 "i'm fine" (i'm not fine)</p>
        <p className={styles.fightItem}>🙄 "whatever" (it's not whatever)</p>
        <p className={styles.fightItem}>😶 the silent treatment</p>
        <p className={styles.fightItem}>💢 saying sorry too late</p>
      </div>
    </div>
  )
}

function Right() {
  return (
    <div className={styles.page}>
      <h3 className={styles.sideTitle}>but here's the thing 💞</h3>

      <div className={styles.fightBut}>
        <p>every single time, no matter how loud it gets — one of us always reaches back.</p>
        <p>one sorry. one look. one hug.</p>
        <p>and suddenly the whole fight feels so small compared to what we have.</p>
      </div>

      <div className={styles.fightDivider}>· · · · · · · · · ·</div>

      <div className={styles.makeUpSteps}>
        <div className={styles.makeUpStep}>
          <span>😔</span><p>the awkward silence</p>
        </div>
        <div className={styles.makeUpArrow}>↓</div>
        <div className={styles.makeUpStep}>
          <span>🥺</span><p>one of us caves</p>
        </div>
        <div className={styles.makeUpArrow}>↓</div>
        <div className={styles.makeUpStep}>
          <span>🫂</span><p>the hug that fixes everything</p>
        </div>
        <div className={styles.makeUpArrow}>↓</div>
        <div className={styles.makeUpStep}>
          <span>💕</span><p>us again, always</p>
        </div>
      </div>

      <div className={styles.fightSticker}>
        <span>🌈</span>
        <span>we always find our way back to each other</span>
      </div>
    </div>
  )
}

export default { Left, Right }
