import { useEffect, useState } from 'react'
import styles from './ShakeLove.module.css'

export default function ShakeLove() {
  const [burst, setBurst] = useState(false)

  // device shake detection
  useEffect(() => {
    let lastX = null, lastY = null, lastZ = null
    const THRESHOLD = 15

    const handleMotion = (e) => {
      const { x, y, z } = e.accelerationIncludingGravity || {}
      if (lastX !== null) {
        const delta = Math.abs(x - lastX) + Math.abs(y - lastY) + Math.abs(z - lastZ)
        if (delta > THRESHOLD) triggerBurst()
      }
      lastX = x; lastY = y; lastZ = z
    }

    window.addEventListener('devicemotion', handleMotion)
    return () => window.removeEventListener('devicemotion', handleMotion)
  }, [])

  const triggerBurst = () => {
    setBurst(true)
    spawnHearts()
    setTimeout(() => setBurst(false), 1000)
  }

  const spawnHearts = () => {
    const emojis = ['💕','💗','💖','🌸','✨','💝','🩷']
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const el = document.createElement('span')
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)]
        Object.assign(el.style, {
          position: 'fixed',
          left: Math.random() * 100 + 'vw',
          top: Math.random() * 100 + 'vh',
          fontSize: (Math.random() * 1.5 + 1) + 'rem',
          pointerEvents: 'none',
          zIndex: 9998,
          animation: 'shakeBurst 1s ease forwards',
        })
        document.body.appendChild(el)
        setTimeout(() => el.remove(), 1000)
      }, i * 40)
    }
  }

  return (
    <>
      <style>{`
        @keyframes shakeBurst {
          0%   { opacity: 1; transform: scale(0.5) translateY(0); }
          50%  { opacity: 1; transform: scale(1.4) translateY(-30px); }
          100% { opacity: 0; transform: scale(1) translateY(-60px); }
        }
      `}</style>
      <button
        className={`${styles.btn} ${burst ? styles.burst : ''}`}
        onClick={triggerBurst}
        title="shake to send love!"
      >
        {burst ? '💖' : '🫶'}
        <span>send love</span>
      </button>
    </>
  )
}
