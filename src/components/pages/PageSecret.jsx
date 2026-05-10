import { useState } from 'react'
import styles from './Pages.module.css'

function Left() {
  const [revealed, setRevealed] = useState(false)

  return (
    <div className={styles.page}>
      <div className={styles.tag} style={{background:'#2a1a3a', color:'#ddd0f0'}}>🔐 secret page</div>
      <h2 className={styles.pageTitle} style={{color:'var(--purple)'}}>just for you, kanhiya</h2>

      {!revealed ? (
        <div className={styles.scratchCard} onClick={() => setRevealed(true)}>
          <div className={styles.scratchOverlay}>
            <span>🫶</span>
            <p>tap to read my heart</p>
          </div>
        </div>
      ) : (
        <div className={styles.secretMsg}>
          <p>
            hum bht ladte hain. bht ups and downs hain humare beech.
            aisa bhi phase aata hai jahan hum dono ek dusre se thak jaate hain,
            preshan ho jaate hain, bht chid jaate hain.
          </p>
          <p>
            but ye hamara pyaar hi hai ki hum dono mudke ek dusre ke paas
            hi wapas aate hain — chahe kuch bhi ho jaaye.
          </p>
          <p>
            hum jaante hain ki hume ek dusre ko nahi chhodna hai.
            jab commit kiya hai, to we will stand up to it. 💪
          </p>
          <p>
            bht tough hota hai ye sab karna. but agar aaj ye nahi kiya,
            to kal ko ye sab khatam ho jaayega — the love, the care, everything.
          </p>
          <p className={styles.secretBold}>
            BAS KABHI BHI APNE PARTNER KO FOR GRANTED MAT LO.
            chahe tu ho ya main — uske liye hamesha efforts karo
            aur usko hamesha apni priority rakho. kyunki usi ne tumhara saath diya hai. 🙏
          </p>
          <p>
            agar koi insaan itna special hai, to make them feel special.
            kuch nahi ghista in sab se — even aapki cheezein bht achi ho jaati hain. 🌟
          </p>
          <p className={styles.secretLove}>
            please remember this. i love you the most. 💕
          </p>
        </div>
      )}

      {revealed && (
        <div className={styles.secretSticker}>
          <span>🌸</span>
          <span>ye phase bhi nikal jaayega</span>
        </div>
      )}
    </div>
  )
}

function Right() {
  const [revealed, setRevealed] = useState(false)

  return (
    <div className={styles.page}>
      <h3 className={styles.sideTitle} style={{color:'var(--purple)'}}>things i never say out loud 🤫</h3>

      {!revealed ? (
        <div className={styles.scratchCard} onClick={() => setRevealed(true)}>
          <div className={styles.scratchOverlay}>
            <span>💌</span>
            <p>tap to read</p>
          </div>
        </div>
      ) : (
        <div className={styles.secretMsg}>
          <p>
            ik main tujhe tang karti hun. bht zyada. 😅
          </p>
          <p>
            but jo cheez main kabhi zyada nahi bolti vo ye hai —
            main pyaar bhi utna hi zyada karti hun. actually usse bhi bht zyada.
          </p>
          <p>
            tere bina ek bhi din nahi nikal paati main apna.
          </p>
          <p>
            aur jab tu gussa hota hai — sab kuch ajeeb lagta hai.
            jaise kuch theek nahi hai duniya mein. 🌍
          </p>
          <p className={styles.secretBold}>
            tu mere liye normal nahi hai kanhiya. tu mera normal hai. 💕
          </p>
          <p className={styles.secretLove}>
            i love you the most. always. 🌙
          </p>
        </div>
      )}

      {revealed && (
        <div className={styles.secretEmojis}>
          {['💕','🌸','✨','💝','🌷'].map((e,i) => (
            <span key={i} style={{animationDelay:`${i*0.2}s`}}>{e}</span>
          ))}
        </div>
      )}
    </div>
  )
}

export default { Left, Right }
