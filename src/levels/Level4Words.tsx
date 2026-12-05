import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { motion } from 'framer-motion'
import type { LevelProps } from '../components/LevelFrame'
import { pick, randInt } from '../lib/utils'
import { sfx } from '../lib/sound'
import { sparkle } from '../components/confetti'
import TimerBar from '../components/TimerBar'
import { useLang } from '../lib/i18n'

const SIZE = 9
type Dir = [number, number]
const H: Dir[] = [[0, 1]]
const V: Dir[] = [[1, 0]]
const D: Dir[] = [[1, 1], [-1, 1]]

// Each word gets harder: longer, trickier direction, less time.
const STAGES: { words: string[]; dirs: Dir[]; time: number }[] = [
  { words: ['CAT', 'DOG', 'SUN', 'BEE', 'OWL', 'FOX', 'PIG', 'COW', 'HEN', 'ANT'], dirs: H, time: 10 },
  { words: ['FROG', 'LION', 'BEAR', 'DUCK', 'FISH', 'STAR', 'CAKE', 'MOON', 'TREE', 'KITE'], dirs: V, time: 9 },
  { words: ['TIGER', 'ZEBRA', 'HORSE', 'MOUSE', 'CLOUD', 'APPLE', 'TRAIN', 'SNAKE', 'PANDA', 'SHEEP'], dirs: D, time: 8 },
  { words: ['RABBIT', 'MONKEY', 'TURTLE', 'PARROT', 'DRAGON', 'BANANA', 'ROCKET', 'SPIDER', 'CASTLE', 'PLANET'], dirs: [...H, ...V, ...D], time: 7 },
  { words: ['PENGUIN', 'DOLPHIN', 'GIRAFFE', 'RAINBOW', 'PUMPKIN', 'OCTOPUS', 'UNICORN', 'HAMSTER', 'BALLOON', 'CHICKEN'], dirs: [...H, ...V, ...D], time: 6 },
]
const COLORS = ['#ff6b9a', '#5b8cff', '#ffb52e', '#3bceac', '#a66cff']

type Placed = { word: string; cells: [number, number][] }

function build(): { grid: string[][]; placed: Placed[] } {
  for (let attempt = 0; attempt < 200; attempt++) {
    const grid: string[][] = Array.from({ length: SIZE }, () => Array(SIZE).fill(''))
    const placed: Placed[] = []
    const used = new Set<string>()
    let ok = true
    for (const st of STAGES) {
      let done = false
      for (let t = 0; t < 300 && !done; t++) {
        const word = pick(st.words)
        if (used.has(word)) continue
        const [dr, dc] = pick(st.dirs)
        const len = word.length
        const r0 = randInt(0, SIZE - 1)
        const c0 = randInt(0, SIZE - 1)
        const r1 = r0 + dr * (len - 1)
        const c1 = c0 + dc * (len - 1)
        if (r1 < 0 || r1 >= SIZE || c1 < 0 || c1 >= SIZE) continue
        const cells: [number, number][] = []
        let fits = true
        for (let i = 0; i < len; i++) {
          const r = r0 + dr * i
          const c = c0 + dc * i
          if (grid[r][c] && grid[r][c] !== word[i]) {
            fits = false
            break
          }
          cells.push([r, c])
        }
        if (!fits) continue
        cells.forEach(([r, c], i) => (grid[r][c] = word[i]))
        placed.push({ word, cells })
        used.add(word)
        done = true
      }
      if (!done) {
        ok = false
        break
      }
    }
    if (!ok) continue
    const AB = 'ABCDEFGHIJKLMNOPRSTUWY'
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (!grid[r][c]) grid[r][c] = pick(AB.split(''))
    return { grid, placed }
  }
  throw new Error('could not build grid')
}

function lineCells(a: [number, number], b: [number, number]): [number, number][] {
  let dr = b[0] - a[0]
  let dc = b[1] - a[1]
  const adr = Math.abs(dr)
  const adc = Math.abs(dc)
  // snap to the nearest of 8 directions
  if (adr > 2 * adc) dc = 0
  else if (adc > 2 * adr) dr = 0
  else {
    const m = Math.max(adr, adc)
    dr = Math.sign(dr) * m
    dc = Math.sign(dc) * m
  }
  const len = Math.max(Math.abs(dr), Math.abs(dc))
  const sr = Math.sign(dr)
  const sc = Math.sign(dc)
  const out: [number, number][] = []
  for (let i = 0; i <= len; i++) {
    const r = a[0] + sr * i
    const c = a[1] + sc * i
    if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) break
    out.push([r, c])
  }
  return out
}

const key = (r: number, c: number) => `${r},${c}`

export default function Level4Words({ onDone }: LevelProps) {
  const { t } = useLang()
  const { grid, placed } = useMemo(build, [])
  const [idx, setIdx] = useState(0)
  const [results, setResults] = useState<('found' | 'missed' | null)[]>(() => placed.map(() => null))
  const [left, setLeft] = useState(STAGES[0].time)
  const [sel, setSel] = useState<[number, number][]>([])
  const [anchor, setAnchor] = useState<[number, number] | null>(null)
  const [shake, setShake] = useState(0)
  const dragStart = useRef<[number, number] | null>(null)
  const moved = useRef(false)
  const finished = idx >= placed.length

  // Per-word timer
  useEffect(() => {
    if (finished) return
    const total = STAGES[idx].time
    const start = Date.now()
    setLeft(total)
    const id = setInterval(() => {
      const l = total - (Date.now() - start) / 1000
      setLeft(Math.max(0, l))
      if (l <= 0) {
        clearInterval(id)
        sfx.bad()
        setResults((r) => r.map((v, i) => (i === idx ? 'missed' : v)))
        setTimeout(() => setIdx((i) => i + 1), 900)
      }
    }, 100)
    return () => clearInterval(id)
  }, [idx, finished])

  useEffect(() => {
    if (!finished) return
    const id = setTimeout(() => onDone(results.filter((r) => r === 'found').length, placed.length), 900)
    return () => clearTimeout(id)
  }, [finished, results, placed.length, onDone])

  const cellColor = new Map<string, string>()
  placed.forEach((p, i) => {
    if (results[i]) p.cells.forEach(([r, c]) => cellColor.set(key(r, c), results[i] === 'found' ? COLORS[i] : '#cbd5e1'))
  })
  const selSet = new Set(sel.map(([r, c]) => key(r, c)))

  const cellAt = (x: number, y: number): [number, number] | null => {
    const el = document.elementFromPoint(x, y) as HTMLElement | null
    const cell = el?.closest('[data-r]') as HTMLElement | null
    if (!cell) return null
    return [Number(cell.dataset.r), Number(cell.dataset.c)]
  }

  const check = (cells: [number, number][]) => {
    if (finished || results[idx]) return false
    const word = cells.map(([r, c]) => grid[r][c]).join('')
    const target = placed[idx]
    const same = (a: [number, number][], b: [number, number][]) => a.length === b.length && a.every(([r, c], i) => r === b[i][0] && c === b[i][1])
    if ((word === target.word || word.split('').reverse().join('') === target.word) && (same(cells, target.cells) || same([...cells].reverse(), target.cells))) {
      sfx.good()
      setResults((r) => r.map((v, i) => (i === idx ? 'found' : v)))
      setTimeout(() => setIdx((i) => i + 1), 500)
      return true
    }
    if (cells.length > 1) {
      sfx.bad()
      setShake((s) => s + 1)
    }
    return false
  }

  const onDown = (e: PointerEvent) => {
    const c = cellAt(e.clientX, e.clientY)
    if (!c) return
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    moved.current = false
    if (anchor) {
      dragStart.current = anchor
      setSel(lineCells(anchor, c))
    } else {
      dragStart.current = c
      setSel([c])
    }
  }
  const onMove = (e: PointerEvent) => {
    if (!dragStart.current) return
    const c = cellAt(e.clientX, e.clientY)
    if (!c) return
    const cells = lineCells(dragStart.current, c)
    if (cells.length > 1) moved.current = true
    setSel(cells)
  }
  const onUp = (e: PointerEvent) => {
    if (!dragStart.current) return
    const start = dragStart.current
    dragStart.current = null
    const c = cellAt(e.clientX, e.clientY) ?? start
    if (!anchor && !moved.current && c[0] === start[0] && c[1] === start[1]) {
      // tap mode: first tap sets the anchor
      setAnchor(start)
      sfx.tap()
      return
    }
    const cells = lineCells(start, c)
    if (check(cells)) sparkle(e.clientX, e.clientY)
    setAnchor(null)
    setSel([])
  }

  return (
    <div className="l4">
      <div className="word-list">
        {placed.map((p, i) => (
          <motion.span
            key={p.word}
            className={`word-chip ${results[i] ?? ''} ${i === idx ? 'current' : ''} ${i > idx ? 'locked' : ''}`}
            style={{ '--c': COLORS[i] } as CSSProperties}
            animate={i === idx ? { scale: [1, 1.12, 1] } : { scale: 1 }}
            transition={{ repeat: i === idx ? Infinity : 0, duration: 0.9 }}
          >
            {i > idx ? '🔒' : p.word}
            {results[i] === 'found' && ' ✅'}
            {results[i] === 'missed' && ' ⏰'}
          </motion.span>
        ))}
      </div>
      {!finished && <TimerBar left={left} total={STAGES[idx].time} />}
      <p className="hint">
        {finished ? t('allDone') : (
          <>
            {t('findWord')} <b style={{ color: COLORS[idx] }}>{placed[idx].word}</b> — {t('findHow')}
          </>
        )}
      </p>
      <motion.div
        className="l4-grid"
        key={shake}
        animate={shake ? { x: [0, -8, 8, -5, 5, 0] } : {}}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
      >
        {grid.map((row, r) =>
          row.map((ch, c) => {
            const k = key(r, c)
            const col = cellColor.get(k)
            const isAnchor = anchor && anchor[0] === r && anchor[1] === c
            return (
              <div
                key={k}
                data-r={r}
                data-c={c}
                className={`l4-cell ${selSet.has(k) ? 'sel' : ''} ${isAnchor ? 'anchor' : ''}`}
                style={col ? { background: col, color: '#fff' } : undefined}
              >
                {ch}
              </div>
            )
          }),
        )}
      </motion.div>
    </div>
  )
}
