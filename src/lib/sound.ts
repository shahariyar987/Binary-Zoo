// Tiny synth sound effects with the Web Audio API, so no audio files are needed.
let ctx: AudioContext | null = null
let muted = false
try {
  muted = localStorage.getItem('bz.muted') === '1'
} catch {
  /* storage unavailable: sound stays on */
}

function audio(): AudioContext | null {
  if (muted) return null
  try {
    if (!ctx) ctx = new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

function tone(freq: number, dur: number, type: OscillatorType = 'sine', delay = 0, vol = 0.12, slideTo?: number) {
  const a = audio()
  if (!a) return
  const t = a.currentTime + delay
  const osc = a.createOscillator()
  const gain = a.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  osc.connect(gain).connect(a.destination)
  osc.start(t)
  osc.stop(t + dur + 0.05)
}

export const sfx = {
  pop: () => tone(520, 0.12, 'triangle', 0, 0.14, 880),
  tap: () => tone(700, 0.06, 'square', 0, 0.05),
  tick: () => tone(1200, 0.04, 'square', 0, 0.04),
  good: () => {
    tone(660, 0.12, 'triangle')
    tone(880, 0.12, 'triangle', 0.09)
    tone(1320, 0.18, 'triangle', 0.18)
  },
  bad: () => {
    tone(220, 0.18, 'sawtooth', 0, 0.07, 140)
    tone(180, 0.22, 'sawtooth', 0.12, 0.07, 110)
  },
  whoosh: () => tone(300, 0.25, 'sine', 0, 0.08, 1200),
  go: () => {
    tone(523, 0.1, 'square', 0, 0.06)
    tone(784, 0.2, 'square', 0.1, 0.06)
  },
  win: () => {
    const notes = [523, 659, 784, 1047, 784, 1047, 1319]
    notes.forEach((n, i) => tone(n, 0.18, 'triangle', i * 0.11, 0.12))
  },
}

export function isMuted() {
  return muted
}

export function setMuted(m: boolean) {
  muted = m
  try {
    localStorage.setItem('bz.muted', m ? '1' : '0')
  } catch {
    /* ignore */
  }
}

// Mobile browsers only allow audio after a touch, so unlock it on the first tap.
function unlock() {
  const a = audio()
  if (a) {
    const o = a.createOscillator()
    const g = a.createGain()
    g.gain.value = 0.0001
    o.connect(g).connect(a.destination)
    o.start()
    o.stop(a.currentTime + 0.02)
  }
  window.removeEventListener('pointerdown', unlock)
}
window.addEventListener('pointerdown', unlock)
