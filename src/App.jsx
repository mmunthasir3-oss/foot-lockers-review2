import { useState } from 'react'
import feedback from './feedback.js'

export const REVIEW_URL = 'https://maps.app.goo.gl/8hFzQ54YfXMP6kmb7?g_st=iw'
export const INSTA_URL = 'https://www.instagram.com/footlockers_tpr?gwpx=MXh4am9hbWQ5MDZocg=='
const PER_PAGE = 3
const PAGES = Math.ceil(feedback.length / PER_PAGE)
const ext = { target: '_blank', rel: 'noopener noreferrer' }

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true } catch {
    // Fallback for phones opening the site over http on Wi-Fi
    const t = document.createElement('textarea')
    t.value = text; document.body.appendChild(t); t.select()
    const ok = document.execCommand('copy'); t.remove(); return ok
  }
}

export default function App() {
  const [page, setPage] = useState(0)
  const [status, setStatus] = useState(null)
  const go = n => { setPage((n + PAGES) % PAGES); setStatus(null) }
  let startX = 0
  const firstDot = Math.min(Math.max(page - 2, 0), PAGES - 5)
  const copy = async (text, i) => {
    const ok = await copyText(text)
    setStatus({ i, label: ok ? 'Copied!' : 'Hold to copy' })
    setTimeout(() => setStatus(null), 1600)
  }
  return (
    <main>
      <img className="logo" src="/logo.png" alt="FOOT LOCKERS" />
      <a className="store" href={REVIEW_URL} {...ext}>
        <img src="/store.png" alt="FOOT LOCKERS, Avinashi Road, Tirupur" />
      </a>
      <h1>Thank you for purchasing</h1>
      <section className="cards"
        onTouchStart={e => (startX = e.touches[0].clientX)}
        onTouchEnd={e => { const d = e.changedTouches[0].clientX - startX; if (Math.abs(d) > 40) go(page + (d < 0 ? 1 : -1)) }}>
        {feedback.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((text, i) => (
          <article key={text}>
            <span className="quote">“</span>
            <p>{text}</p>
            <button onClick={() => copy(text, i)} aria-live="polite">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7V3h8l4 4v10H8zM16 3v4h4M8 7H4v14h12v-4" /></svg>
              {status?.i === i ? status.label : 'Click to Copy'}
            </button>
          </article>
        ))}
      </section>
      <p className="note">Optional ideas. Edit to match your own visit, or write your own.</p>
      <button className="next" onClick={() => go(page + 1)} aria-label="Next page">{page + 1}/{PAGES} →</button>
      <div className="dots">
        {[0, 1, 2, 3, 4].map(k => (
          <button key={k} className={firstDot + k === page ? 'on' : ''} onClick={() => go(firstDot + k)} aria-label={`Page ${firstDot + k + 1}`} />
        ))}
      </div>
      <a className="link dark" href={REVIEW_URL} {...ext}><img src="/maps.png" alt="" /><i />Google Reviews<b>›</b></a>
      <a className="link light" href={INSTA_URL} {...ext}><img src="/insta.png" alt="" /><i />Instagram Account<b>›</b></a>
    </main>
  )
}
