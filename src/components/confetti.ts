import confetti from 'canvas-confetti'

export function burst(power = 1) {
  const colors = ['#ff5fa2', '#ffd23f', '#3bceac', '#5b8cff', '#a66cff', '#ff8c42']
  confetti({ particleCount: Math.round(90 * power), spread: 80, origin: { y: 0.6 }, colors })
  if (power > 1) {
    setTimeout(() => confetti({ particleCount: 60, angle: 60, spread: 70, origin: { x: 0 }, colors }), 250)
    setTimeout(() => confetti({ particleCount: 60, angle: 120, spread: 70, origin: { x: 1 }, colors }), 400)
  }
}

export function sparkle(x: number, y: number) {
  confetti({
    particleCount: 18,
    spread: 50,
    startVelocity: 18,
    scalar: 0.7,
    ticks: 60,
    origin: { x: x / window.innerWidth, y: y / window.innerHeight },
    colors: ['#ffd23f', '#ff5fa2', '#3bceac'],
  })
}
