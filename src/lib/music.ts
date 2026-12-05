// Very soft lullaby-style background music, synthesised live with Web Audio (no audio files).
// Gentle chord pads plus a random pentatonic "music box" melody, quiet and slow.
let ctx: AudioContext | null = null
let master: GainNode | null = null
let timer: ReturnType<typeof setInterval> | null = null
let nextTime = 0
let step = 0
let on = true
let started = false

try {
  on = localStorage.getItem('bz.music') !== '0'
} catch {
  /* default on */
}

const BPM = 76
const BEAT = 60 / BPM
// C - Am - F - G, one bar each (4 beats)
const CHORDS = [
  [261.63, 329.63, 392.0],
  [220.0, 261.63, 329.63],
  [174.61, 220.0, 261.63],
  [196.0, 246.94, 293.66],
]
const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]

function note(freq: number, t: number, dur: number, type: OscillatorType, vol: number) {
  if (!ctx || !master) return
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = type
  o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.08, dur / 3))
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(master)
  o.start(t)
  o.stop(t + dur + 0.05)
}

function schedule() {
  if (!ctx) return
  while (nextTime < ctx.currentTime + 1.2) {
    const bar = Math.floor(step / 4) % CHORDS.length
    const beat = step % 4
    if (beat === 0) {
      CHORDS[bar].forEach((f) => note(f / 2, nextTime, BEAT * 4, 'sine', 0.05))
      note(CHORDS[bar][0] / 4, nextTime, BEAT * 3.5, 'sine', 0.06)
    }
    // music-box melody: soft notes on most beats, with the odd rest
    if (Math.random() < 0.7) {
      const f = PENTA[Math.floor(Math.random() * PENTA.length)]
      note(f, nextTime, BEAT * 1.6, 'triangle', 0.045)
    }
    if (beat === 2 && Math.random() < 0.4) note(PENTA[Math.floor(Math.random() * 4)] / 2, nextTime + BEAT / 2, BEAT, 'triangle', 0.03)
    nextTime += BEAT
    step++
  }
}

function begin() {
  if (!on) return
  try {
    if (!ctx) {
      ctx = new AudioContext()
      master = ctx.createGain()
      master.gain.value = 0.55
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 2200
      master.connect(lp).connect(ctx.destination)
    }
    if (ctx.state === 'suspended') void ctx.resume()
    if (!timer) {
      nextTime = ctx.currentTime + 0.1
      timer = setInterval(schedule, 250)
    }
  } catch {
    /* audio not available */
  }
}

function halt() {
  if (timer) clearInterval(timer)
  timer = null
}

export function isMusicOn() {
  return on
}

export function setMusicOn(v: boolean) {
  on = v
  try {
    localStorage.setItem('bz.music', v ? '1' : '0')
  } catch {
    /* ignore */
  }
  if (v) begin()
  else halt()
}

/** Call once. Music begins on the first tap (browsers block audio before that). */
export function initMusic() {
  if (started) return
  started = true
  const first = () => {
    begin()
    window.removeEventListener('pointerdown', first)
  }
  window.addEventListener('pointerdown', first)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      halt()
      void ctx?.suspend()
    } else if (on && ctx) {
      void ctx.resume()
      begin()
    }
  })
}
