import { useEffect } from 'react'

const emojis = ['💕', '💗', '🌸', '✨', '💞', '🩷', '💝', '🌷']

export default function FloatingHearts() {
  useEffect(() => {
    const container = document.getElementById('hearts-bg')
    const spawn = () => {
      const el = document.createElement('span')
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)]
      const dur = Math.random() * 8 + 6
      Object.assign(el.style, {
        position: 'fixed', bottom: '-40px',
        left: Math.random() * 100 + 'vw',
        fontSize: (Math.random() * 1 + 0.6) + 'rem',
        pointerEvents: 'none', zIndex: 0, opacity: 0.4,
        animation: `floatUp ${dur}s linear forwards`,
      })
      container.appendChild(el)
      setTimeout(() => el.remove(), dur * 1000)
    }
    for (let i = 0; i < 8; i++) setTimeout(spawn, i * 300)
    const id = setInterval(spawn, 900)
    return () => clearInterval(id)
  }, [])

  return (
    <>
      <style>{`
        @keyframes floatUp {
          from { transform: translateY(0) rotate(0deg); opacity: 0.4; }
          to   { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
      <div id="hearts-bg" style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:0 }} />
    </>
  )
}
