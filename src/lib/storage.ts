import { starsFor } from './utils'

// All progress lives in the browser's localStorage. Nothing is sent anywhere.
const KEY = 'brainyzoo.v2'

export type Record_ = {
  best: number
  max: number
  stars: number
  plays: number
  last: number
  lastAt: string
}

export type HistoryItem = { kind: 'focus' | 'iq'; level?: number; score: number; max: number; at: string }

export type SaveData = {
  name: string
  focus: Record<string, Record_>
  iq: Record_ | null
  history: HistoryItem[]
}

const empty = (): SaveData => ({ name: '', focus: {}, iq: null, history: [] })

export function load(): SaveData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return memory ?? empty()
    return { ...empty(), ...JSON.parse(raw) }
  } catch {
    return memory ?? empty()
  }
}

let memory: SaveData | null = null

function save(d: SaveData) {
  memory = d
  try {
    localStorage.setItem(KEY, JSON.stringify(d))
  } catch {
    /* storage blocked: scores last until the page closes */
  }
}

function merge(prev: Record_ | null | undefined, score: number, max: number): { rec: Record_; isBest: boolean } {
  const stars = starsFor(score, max)
  const at = new Date().toISOString()
  if (!prev) return { rec: { best: score, max, stars, plays: 1, last: score, lastAt: at }, isBest: true }
  const isBest = score > prev.best
  return {
    rec: {
      best: Math.max(prev.best, score),
      max,
      stars: Math.max(prev.stars, stars),
      plays: prev.plays + 1,
      last: score,
      lastAt: at,
    },
    isBest,
  }
}

export function recordFocus(level: number, score: number, max: number) {
  const d = load()
  const { rec, isBest } = merge(d.focus[level], score, max)
  d.focus[level] = rec
  d.history = [{ kind: 'focus' as const, level, score, max, at: rec.lastAt }, ...d.history].slice(0, 50)
  save(d)
  return { isBest, stars: starsFor(score, max) }
}

export function recordIQ(score: number, max: number) {
  const d = load()
  const { rec, isBest } = merge(d.iq, score, max)
  d.iq = rec
  d.history = [{ kind: 'iq' as const, score, max, at: rec.lastAt }, ...d.history].slice(0, 50)
  save(d)
  return { isBest, stars: starsFor(score, max) }
}

export function setName(name: string) {
  const d = load()
  d.name = name.slice(0, 20)
  save(d)
}

export function resetAll() {
  const name = load().name
  save({ ...empty(), name })
}
