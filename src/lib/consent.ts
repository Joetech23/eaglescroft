import { useSyncExternalStore } from 'react'

/**
 * The visitor's answer to "May we count your visit?". It is kept only in their own browser, for a year.
 * Google Tag Manager loads after a "yes" and never before (see components/seo/Tracking.tsx).
 */
export type Answer = 'yes' | 'no'
const KEY = 'es-tracking'
const EVENT = 'es-tracking-change'
const YEAR = 365 * 24 * 60 * 60 * 1000

/** Never tracked, whatever the answer: DCLM Present (its privacy page promises it) and the private client pages. */
const PRIVATE = ['/dclmpresents', '/portal', '/admin', '/auth']
export const mayTrack = (path: string) => !PRIVATE.some((p) => path === p || path.startsWith(`${p}/`))

/** True once Google's script has started in this tab. It cannot be switched off, only left behind by a fresh load. */
export const googleRuns = () => 'dataLayer' in window

/** For a browser that refuses to store anything: the answer then lasts until the tab is closed. */
let here: Answer | null = null

function read(): Answer | 'ask' {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as { answer?: unknown; at?: unknown } | null
    if ((saved?.answer === 'yes' || saved?.answer === 'no') && Date.now() - Number(saved.at) < YEAR) return saved.answer
  } catch {}
  return here ?? 'ask'
}

/** Google's own cookies, on this address and on the ones above it (www.example.com and example.com). */
function removeGoogleCookies() {
  const parts = window.location.hostname.split('.')
  const domains = ['', ...parts.slice(0, -1).map((_, i) => `; domain=.${parts.slice(i).join('.')}`)]
  for (const name of document.cookie.split(';').map((c) => c.split('=')[0].trim())) {
    if (!/^_(ga|gid|gat|gcl|gac|dc_gtm)/.test(name)) continue
    for (const d of domains) document.cookie = `${name}=; path=/; max-age=0${d}`
  }
}

export function saveAnswer(answer: Answer) {
  here = answer
  try {
    localStorage.setItem(KEY, JSON.stringify({ answer, at: Date.now() }))
  } catch {}
  window.dispatchEvent(new Event(EVENT))
  if (answer === 'no') {
    removeGoogleCookies()
    if (googleRuns()) window.location.reload()
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange)
  window.addEventListener('storage', onChange) // answered in another tab
  return () => {
    window.removeEventListener(EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

/** 'wait' on the server and in the first moment of the page, so that nothing flashes. */
export const useAnswer = () => useSyncExternalStore<Answer | 'ask' | 'wait'>(subscribe, read, () => 'wait')
