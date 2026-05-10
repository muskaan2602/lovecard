import { useState } from 'react'
import Book from './components/Book'
import FloatingHearts from './components/FloatingHearts'
import LockScreen from './components/LockScreen'
import Confetti from './components/Confetti'
import ShakeLove from './components/ShakeLove'
import './index.css'

export default function App() {
  const [unlocked, setUnlocked] = useState(false)
  const [confetti, setConfetti] = useState(false)

  const handleUnlock = () => {
    setConfetti(true)
    setTimeout(() => setUnlocked(true), 800)
    setTimeout(() => setConfetti(false), 4000)
  }

  return (
    <>
      <FloatingHearts />
      <Confetti active={confetti} />
      {unlocked
        ? <>
            <Book />
            <ShakeLove />
          </>
        : <LockScreen onUnlock={handleUnlock} />
      }
    </>
  )
}
