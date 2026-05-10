import { useEffect } from 'react'

const COLORS = ['#f7c5d5','#ddd0f0','#c9edd8','#fddcc4','#c5dff7','#fdf0c2','#ff8fab','#c44dff']
const EMOJIS = ['💕','🌸','✨','💝','🌷','⭐']

export default function Confetti({ active }) {
  useEffect(() => {
    if (!active) return
    const container = document.getElementById('confetti-container')

    for (let i = 0; i < 80; i++) {
      setTimeout(() => {
        const el = document.createElement('div')
        const isEmoji = Math.random() > 0.5
        if (isEmoji) {
          el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
          el.style.fontSize = (Math.random() * 1.2 + 0.8) + 'rem'
        } else {
          el.style.width  = (Math.random() * 10 + 6) + 'px'
          el.style.height = (Math.random() * 6  + 4) + 'px'
          el.style.background = COLORS[Math.floor(Math.random() * COLORS.length)]
          el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px'
        }
        Object.assign(el.style, {
          position: 'fixed',
          left: Math.random() * 100 + 'vw',
          top: '-20px',
          pointerEvents: 'none',
          zIndex: 9999,
          animation: `confettiFall ${Math.random() * 2 + 1.5}s ease-in forwards`,
          animationDelay: Math.random() * 0.5 + 's',
        })
        container.appendChild(el)
        setTimeout(() => el.remove(), 4000)
      }, i * 30)
    }
  }, [active])

  return (
    <>
      <style>{`
        @keyframes confettiFall {
          0%   { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(105vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
      <div id="confetti-container" style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:9999 }} />
    </>
  )
}
