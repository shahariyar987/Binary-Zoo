import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'bn'
export type LText = { en: string; bn: string }

const STR = {
  // general
  back: { en: 'Back', bn: 'ফিরে যাও' },
  again: { en: '🔁 Again', bn: '🔁 আবার' },
  map: { en: '🗺️ Map', bn: '🗺️ ম্যাপ' },
  next: { en: 'Next ➡️', bn: 'পরের ➡️' },
  home: { en: '🏠 Home', bn: '🏠 হোম' },
  go: { en: 'GO!', bn: 'শুরু!' },
  ready: { en: "I'm ready! 🚀", bn: 'আমি তৈরি! 🚀' },
  level: { en: 'Level', bn: 'লেভেল' },
  round: { en: 'Round', bn: 'রাউন্ড' },
  newBest: { en: '🏅 New best!', bn: '🏅 নতুন রেকর্ড!' },
  praise0: { en: 'Nice try!', bn: 'ভালো চেষ্টা!' },
  praise1: { en: 'Good job!', bn: 'দারুণ!' },
  praise2: { en: 'Great work!', bn: 'চমৎকার!' },
  praise3: { en: 'SUPERSTAR!', bn: 'সুপারস্টার!' },
  // credit
  madeWith: { en: 'Made with 💜 by', bn: '💜 দিয়ে তৈরি করেছেন' },
  rights: { en: 'All rights reserved.', bn: 'সর্বস্বত্ব সংরক্ষিত।' },
  // landing
  tagline: { en: 'Focus games & brain puzzles for clever kids 🧠✨', bn: 'চটপটে বন্ধুদের জন্য মনোযোগের খেলা ও বুদ্ধির ধাঁধা 🧠✨' },
  owlSays: { en: "Hoot hoot! I'm Professor Owl.\nReady to train your brain?", bn: 'হুউ হুউ! আমি প্রফেসর হুতুম।\nমগজ খাটানোর জন্য তৈরি?' },
  askName: { en: "What's your name, explorer?", bn: 'তোমার নাম কী, অভিযাত্রী?' },
  namePh: { en: 'Type your name', bn: 'তোমার নাম লেখো' },
  letsPlay: { en: "Let's Play! 🎉", bn: 'চলো খেলি! 🎉' },
  // home
  pickGame: { en: 'Pick a game!', bn: 'একটা খেলা বেছে নাও!' },
  hi: { en: 'Hi', bn: 'হ্যালো' },
  whatPlay: { en: 'What do you want to play today?', bn: 'আজ কোন খেলা খেলতে চাও?' },
  focusJungle: { en: 'Focus Jungle', bn: 'ফোকাস জঙ্গল' },
  mindQuest: { en: 'Mind Quest', bn: 'মাইন্ড কোয়েস্ট' },
  focusSub: { en: '{n} levels to test your eyes & attention', bn: '{n}টি লেভেলে চোখ ও মনোযোগের পরীক্ষা' },
  mindSub: { en: 'riddles, patterns & brain teasers', bn: 'ধাঁধা, প্যাটার্ন ও বুদ্ধির খেলা' },
  newTag: { en: 'New!', bn: 'নতুন!' },
  play: { en: 'PLAY ▶', bn: 'খেলো ▶' },
  trophyRoom: { en: '🏆 My Trophy Room', bn: '🏆 আমার ট্রফি ঘর' },
  best: { en: 'Best', bn: 'সেরা' },
  last: { en: 'Last', bn: 'শেষবার' },
  // trophies
  trophyTitle: { en: 'Trophy Room', bn: 'ট্রফি ঘর' },
  my: { en: 'My', bn: 'আমার' },
  starsCollected: { en: 'stars collected', bn: 'টি তারা জমেছে' },
  notPlayed: { en: 'Not played yet', bn: 'এখনো খেলা হয়নি' },
  plays: { en: 'plays', bn: 'বার খেলা' },
  recent: { en: 'Recent games', bn: 'সাম্প্রতিক খেলা' },
  reset: { en: '🧹 Reset my scores', bn: '🧹 স্কোর মুছে ফেলো' },
  resetAsk: { en: 'Reset all your scores?', bn: 'সব স্কোর মুছে ফেলবে?' },
  savedLocal: { en: 'Scores are saved only on this device.', bn: 'স্কোর শুধু এই ডিভাইসেই জমা থাকে।' },
  // level 1/2 shared
  lookCareful: { en: 'Look carefully and remember each one! 👀', bn: 'ভালো করে দেখো আর মনে রাখো! 👀' },
  tapShadow: { en: 'Tap a shadow, then tap its name! 🕵️', bn: 'একটা ছায়ায় ট্যাপ করো, তারপর তার নামে! 🕵️' },
  // level seen
  whichSeen: { en: 'Which one did you see before? 🤔', bn: 'এর মধ্যে কোনটা আগে দেখেছিলে? 🤔' },
  seenGood: { en: 'Yes, you saw it! 🎉', bn: 'ঠিক! এটাই দেখেছিলে! 🎉' },
  seenBad: { en: 'It was this one 👆', bn: 'এটাই ছিল 👆' },
  // level 3 (ball)
  ballReveal: { en: 'Watch the GOLDEN ball! ✨', bn: 'সোনালি বলটা খেয়াল করো! ✨' },
  ballShuffle: { en: 'Keep your eyes on it… 👀', bn: 'চোখ রাখো ওটার ওপর… 👀' },
  ballPick: { en: 'Where is the golden ball? Tap it!', bn: 'সোনালি বলটা কোথায়? ট্যাপ করো!' },
  ballGood: { en: 'Yay! You found it! 🎉', bn: 'হুররে! পেয়ে গেছ! 🎉' },
  ballBad: { en: 'Oops! It was this one 👆', bn: 'আহা! ওটা ছিল এটা 👆' },
  // level 4 (bunny)
  bunnyPeek: { en: 'Spot the bunny! 🐰', bn: 'খরগোশটাকে দেখে নাও! 🐰' },
  bunnyShuffle: { en: 'Shuffle shuffle… 🪣', bn: 'বালতি ঘুরছে… 🪣' },
  bunnyPick: { en: 'Which bucket hides the bunny?', bn: 'কোন বালতির নিচে খরগোশ?' },
  bunnyGood: { en: 'Hooray! Bunny found! 🥕', bn: 'হুররে! খরগোশ পেয়েছ! 🥕' },
  bunnyBad: { en: 'Oh no! The bunny was over there!', bn: 'ইশ! খরগোশ তো ওখানে ছিল!' },
  // level 5 (words)
  findWord: { en: 'Find', bn: 'খুঁজে বের করো' },
  findHow: { en: 'drag across it, or tap first & last letter', bn: 'আঙুল টেনে নাও, অথবা প্রথম ও শেষ অক্ষরে ট্যাপ করো' },
  allDone: { en: 'All done! 🎉', bn: 'শেষ! 🎉' },
  // level 6 (numbers)
  tap: { en: 'Tap', bn: 'ট্যাপ করো' },
  // level 7 (birds)
  birdShow: { en: 'This is YOUR bird! Remember it! 👇', bn: 'এটা তোমার পাখি! মনে রাখো! 👇' },
  birdRace: { en: 'The race is on! Follow your bird! 🏁', bn: 'দৌড় শুরু! তোমার পাখিকে অনুসরণ করো! 🏁' },
  birdPick: { en: 'Stop! Which one is your bird?', bn: 'থামো! কোনটা তোমার পাখি?' },
  birdGood: { en: 'Amazing tracking! 🦅', bn: 'অসাধারণ! ঠিক ধরেছ! 🦅' },
  birdBad: { en: 'So close! Your bird is the glowing one ✨', bn: 'একটুর জন্য! তোমার পাখিটা জ্বলজ্বল করছে ✨' },
  // IQ
  iqTitle: { en: 'Mind Quest 🧠', bn: 'মাইন্ড কোয়েস্ট 🧠' },
  iqIntroTitle: { en: "Professor Owl's Mind Quest", bn: 'প্রফেসর হুতুমের মাইন্ড কোয়েস্ট' },
  iqStart: { en: 'Start the quest! 🧩', bn: 'শুরু করো! 🧩' },
  iqSeeResults: { en: 'See my results 🏆', bn: 'ফলাফল দেখো 🏆' },
  iqCorrect: { en: '🎉 Correct!', bn: '🎉 ঠিক!' },
  iqTimeUp: { en: "⏰ Time's up!", bn: '⏰ সময় শেষ!' },
  iqWrong: { en: '🙈 Not quite!', bn: '🙈 হলো না!' },
  youAre: { en: 'You are a…', bn: 'তুমি একজন…' },
  playAgain: { en: '🔁 Play again', bn: '🔁 আবার খেলো' },
  iqFun: { en: 'Just for fun, this is a brain-game score, not an official IQ test.', bn: 'শুধু মজার জন্য, এটা আসল আইকিউ পরীক্ষা নয়।' },
  rank0: { en: 'Curious Kitten', bn: 'কৌতূহলী বিড়ালছানা' },
  rank1: { en: 'Clever Fox', bn: 'চালাক শিয়াল' },
  rank2: { en: 'Wise Owl', bn: 'জ্ঞানী পেঁচা' },
  rank3: { en: 'Genius Dolphin', bn: 'জিনিয়াস ডলফিন' },
  // top bar
  langBtn: { en: 'বাংলা', bn: 'English' },
} satisfies Record<string, LText>

export type Key = keyof typeof STR

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  t: (k: Key, vars?: Record<string, string | number>) => string
  tx: (x: LText) => string
}

const LangCtx = createContext<Ctx | null>(null)

function readLang(): Lang {
  try {
    const v = localStorage.getItem('bz.lang')
    if (v === 'bn' || v === 'en') return v
  } catch {
    /* ignore */
  }
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('bn') ? 'bn' : 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang)
  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem('bz.lang', l)
    } catch {
      /* ignore */
    }
  }, [])
  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en'
  }, [lang])
  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (k, vars) => {
        let s: string = STR[k][lang]
        if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, String(b))
        return s
      },
      tx: (x) => x[lang],
    }),
    [lang, setLang],
  )
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang(): Ctx {
  const c = useContext(LangCtx)
  if (!c) throw new Error('LangProvider missing')
  return c
}
