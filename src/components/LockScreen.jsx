import { useState, useEffect } from 'react'
import styles from './LockScreen.module.css'

const CORRECT = '0710'
const KEYS = ['1','2','3','4','5','6','7','8','9','','0','⌫']

export default function LockScreen({ onUnlock }) {
  const [pin, setPin] = useState('')
  const [error, setError] = useState(false)
  const [shake, setShake] = useState(false)

  const handleKey = (k) => {
    if (k === '⌫') {
      setPin(p => p.slice(0, -1))
      return
    }
    if (k === '') return
    if (pin.length >= 4) return
    const next = pin + k
    setPin(next)
    if (next.length === 4) {
      setTimeout(() => check(next), 200)
    }
  }

  const check = (val) => {
    if (val === CORRECT) {
      onUnlock()
    } else {
      setError(true)
      setShake(true)
      setTimeout(() => { setPin(''); setShake(false); setError(false) }, 800)
    }
  }

  // keyboard support
  useEffect(() => {
    const handler = (e) => {
      if (e.key >= '0' && e.key <= '9') handleKey(e.key)
      if (e.key === 'Backspace') handleKey('⌫')
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [pin])

  return (
    <div className={styles.screen}>
      <div className={`${styles.card} ${shake ? styles.shake : ''}`}>
        <div className={styles.lock}>{error ? '❌' : '🔒'}</div>
        <h1 className={styles.title}>enter the pin</h1>
        <p className={styles.hint}>hint: the day we first met properly 🌸</p>

        {/* dots */}
        <div className={styles.dots}>
          {[0,1,2,3].map(i => (
            <div key={i} className={`${styles.dot} ${pin.length > i ? styles.dotFilled : ''} ${error ? styles.dotError : ''}`} />
          ))}
        </div>

        {/* numpad */}
        <div className={styles.pad}>
          {KEYS.map((k, i) => (
            <button
              key={i}
              className={`${styles.key} ${k === '' ? styles.keyEmpty : ''} ${k === '⌫' ? styles.keyDel : ''}`}
              onClick={() => handleKey(k)}
              disabled={k === ''}
            >
              {k}
            </button>
          ))}
        </div>

        {error && <p className={styles.errorMsg}>wrong pin, try again 🥺</p>}
        <p className={styles.sub}>only you know this one 💌</p>
      </div>
    </div>
  )
}
