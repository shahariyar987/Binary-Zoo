import type { LText } from '../lib/i18n'

export const RANKS: { min: number; title: LText; e: string }[] = [
  { min: 0, title: { en: 'Curious Kitten', bn: 'কৌতূহলী বিড়ালছানা' }, e: '🐱' },
  { min: 0.4, title: { en: 'Clever Fox', bn: 'চালাক শিয়াল' }, e: '🦊' },
  { min: 0.65, title: { en: 'Wise Owl', bn: 'জ্ঞানী পেঁচা' }, e: '🦉' },
  { min: 0.85, title: { en: 'Genius Dolphin', bn: 'জিনিয়াস ডলফিন' }, e: '🐬' },
]

/** Rank by the share of correct answers, so it works for any number of questions. */
export const rankFor = (score: number, max: number) => [...RANKS].reverse().find((r) => score / Math.max(1, max) >= r.min)!
