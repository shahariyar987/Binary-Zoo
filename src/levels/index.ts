import type { LevelMeta } from '../components/LevelFrame'
import Level1Pictures from './Level1Pictures'
import LevelSeen from './LevelSeen'
import Level2Ball from './Level2Ball'
import Level3Bunny from './Level3Bunny'
import Level4Words from './Level4Words'
import Level5Rings from './Level5Rings'
import Level6Birds from './Level6Birds'

const L = (en: string, bn: string) => ({ en, bn })

export const LEVELS: LevelMeta[] = [
  {
    id: 1,
    title: L('Picture Memory', 'ছবির স্মৃতি'),
    emoji: '🖼️',
    color: '#ff6b9a',
    howTo: [
      L('15 pictures will pop up one by one (15 seconds).', '15টা ছবি একটা একটা করে আসবে (15 সেকেন্ড)।'),
      L('Remember every one!', 'সবগুলো মনে রাখো!'),
      L('Then match each shadow to its name.', 'তারপর প্রতিটা ছায়ার সঙ্গে নাম মেলাও।'),
    ],
    Component: Level1Pictures,
  },
  {
    id: 2,
    title: L('Seen Before?', 'আগে দেখেছ?'),
    emoji: '👀',
    color: '#f43f9d',
    howTo: [
      L('20 pictures will flash by, 1 second each.', '20টা ছবি আসবে, প্রতিটা 1 সেকেন্ড করে।'),
      L('Then you get 4 pictures at a time.', 'তারপর একবারে 4টা ছবি দেখানো হবে।'),
      L('Tap the one you saw before!', 'যেটা আগে দেখেছ সেটায় ট্যাপ করো!'),
    ],
    Component: LevelSeen,
  },
  {
    id: 3,
    title: L('Golden Ball', 'সোনালি বল'),
    emoji: '🟡',
    color: '#ffb52e',
    howTo: [
      L('4 balls sit in a circle. One is GOLDEN.', '4টা বল গোল হয়ে আছে। একটা সোনালি।'),
      L('They shuffle for 10 seconds.', '10 সেকেন্ড ধরে ওরা জায়গা বদলাবে।'),
      L('Tap the golden ball! 3 rounds, each one faster.', 'সোনালি বলটায় ট্যাপ করো! 3 রাউন্ড, প্রতিবার আরও দ্রুত।'),
    ],
    Component: Level2Ball,
  },
  {
    id: 4,
    title: L('Bunny Hide & Seek', 'খরগোশ লুকোচুরি'),
    emoji: '🐰',
    color: '#3bceac',
    howTo: [
      L('A bunny hides under one of 5 buckets.', '5টা বালতির একটার নিচে খরগোশ লুকিয়ে আছে।'),
      L('The buckets swap places.', 'বালতিগুলো জায়গা বদলাবে।'),
      L('Find the bunny! 3 rounds.', 'খরগোশটাকে খুঁজে বের করো! 3 রাউন্ড।'),
    ],
    Component: Level3Bunny,
  },
  {
    id: 5,
    title: L('Word Hunt', 'শব্দ শিকার'),
    emoji: '🔤',
    color: '#5b8cff',
    howTo: [
      L('Find 5 words in a 9×9 letter grid.', '9×9 অক্ষরের ছকে 5টা ইংরেজি শব্দ খুঁজে বের করো।'),
      L('Words go across, down or diagonally.', 'শব্দ আড়াআড়ি, লম্বালম্বি বা কোনাকুনি থাকে।'),
      L('Each word is longer and gets less time (10s down to 6s)!', 'প্রতিটা শব্দ আগেরটার চেয়ে বড় আর সময় কম (10 থেকে 6 সেকেন্ড)!'),
    ],
    Component: Level4Words,
  },
  {
    id: 6,
    title: L('Spinning Numbers', 'ঘূর্ণি সংখ্যা'),
    emoji: '🎡',
    color: '#a66cff',
    howTo: [
      L('40 number balls spin on 4 rings.', '4টা বৃত্তে 40টা সংখ্যার বল ঘুরছে।'),
      L('Tap them in order: 1, 2, 3… up to 40.', 'ক্রমানুসারে ট্যাপ করো: 1, 2, 3… 40 পর্যন্ত।'),
      L('You have 1 minute 10 seconds!', 'সময় 1 মিনিট 10 সেকেন্ড!'),
    ],
    Component: Level5Rings,
  },
  {
    id: 7,
    title: L('Bird Race', 'পাখির দৌড়'),
    emoji: '🐦',
    color: '#ff8c42',
    howTo: [
      L('12 birds line up. One of them is YOURS.', '12টা পাখি সারিতে দাঁড়িয়েছে। একটা তোমার।'),
      L('They race and swap places for 30 seconds.', '30 সেকেন্ড ধরে ওরা দৌড়াবে আর জায়গা বদলাবে।'),
      L('Then tap your bird!', 'তারপর তোমার পাখিটায় ট্যাপ করো!'),
    ],
    Component: Level6Birds,
  },
]
