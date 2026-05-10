import styles from './Pages.module.css'

const songs = [
  { num: '01', title: 'California Love', artist: 'Cheema Y', note: 'his absolute favourite 🌴', fav: true, url: 'https://open.spotify.com/track/610keNiNVTIkYD0CqeSerg' },
  { num: '02', title: 'Police', artist: 'Cheema Y', note: 'the one he plays on repeat 🚨', fav: true, url: 'https://open.spotify.com/track/4DrDsY7ExVwT371fdjcjgA' },
  { num: '03', title: 'Bairan', artist: 'Banjaare', note: 'hits different every time 🎶', fav: true, url: 'https://open.spotify.com/track/0RsH8g8DxdYZgdGcod5I36' },
  { num: '04', title: 'Tutor', artist: 'Cheema Y', note: 'certified banger 🔥', fav: true, url: 'https://open.spotify.com/track/2KQBM1PYjg2ZpeA5xbTjrJ' },
  { num: '05', title: 'Total', artist: 'Nawme Hooda', note: 'pure vibe 💫', fav: true, url: 'https://open.spotify.com/track/2UnJTK5NiGTD9L9wsYz1Az' },
  { num: '06', title: 'Love Exit', artist: 'Jind Universe', note: 'saving the best for last 💌', fav: true, url: 'https://open.spotify.com/track/1AJdSEoU80D9dIGHMHih3C' },
]

function Left() {
  return (
    <div className={styles.page}>
      <div className={styles.tag}>chapter five 🎵</div>
      <h2 className={styles.pageTitle}>our playlist</h2>
      <p className={styles.cardSubtitle}>songs that remind me of you 🎧</p>

      <div className={styles.playlistCover}>
        <div className={styles.vinylRecord}>🎵</div>
        <div className={styles.playlistInfo}>
          <strong>us, always</strong>
          <span>curated with love</span>
          <span>∞ songs · forever long</span>
        </div>
      </div>

      <div className={styles.trackList}>
        {songs.slice(0,3).map((s,i) => (
          <a key={i} className={`${styles.track} ${s.fav ? styles.trackFav : ''}`}
            href={s.url} target="_blank" rel="noreferrer">
            <span className={styles.trackNum}>⭐</span>
            <div className={styles.trackInfo}>
              <strong>{s.title}</strong>
              <small>{s.artist} · {s.note}</small>
            </div>
            <span className={styles.trackPlay}>▶</span>
          </a>
        ))}
      </div>
    </div>
  )
}

function Right() {
  return (
    <div className={styles.page}>
      <h3 className={styles.sideTitle}>continued... 🎶</h3>

      <div className={styles.trackList}>
        {songs.slice(3).map((s,i) => (
          <a key={i} className={`${styles.track} ${s.fav ? styles.trackFav : ''}`}
            href={s.url} target="_blank" rel="noreferrer">
            <span className={styles.trackNum}>⭐</span>
            <div className={styles.trackInfo}>
              <strong>{s.title}</strong>
              <small>{s.artist} · {s.note}</small>
            </div>
            <span className={styles.trackPlay}>▶</span>
          </a>
        ))}
      </div>

      <div className={styles.nowPlaying}>
        <span className={styles.npDot} />
        <span>now playing: <em>Love Exit — Jind Universe</em></span>
      </div>
    </div>
  )
}

export default { Left, Right }
