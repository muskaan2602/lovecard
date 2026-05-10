import { useEffect, useRef, useState } from 'react'
import styles from './LoveMeter.module.css'

export default function LoveMeter() {
  const [filled, setFilled] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setFilled(true); obs.disconnect() } },
      { threshold: 0.5 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section className={styles.section} ref={ref}>
      <h2>the official love meter 💘</h2>
      <div className={styles.container}>
        <p className={styles.label}>how much i love you</p>
        <div className={styles.bar}>
          <div className={styles.fill} style={{ width: filled ? '100%' : '0%' }} />
        </div>
        <div className={styles.value}>∞ %</div>
      </div>
      <p className={styles.note}>yes, it broke the scale. you did that.</p>
    </section>
  )
}
