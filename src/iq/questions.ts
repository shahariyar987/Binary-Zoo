import type { LText } from '../lib/i18n'

// 45 original puzzles in the style of common IQ puzzle families
// (number series, patterns, odd-one-out, analogies, riddles, logic, matrices).
// Each play draws 17 of them at random. Every text has an English and a Bangla version.
export type Question = {
  kind: LText
  host: string
  q: LText
  visual?: string[]
  grid?: string[][]
  options: LText[]
  answer: number // index into options
  why: LText
}

const t = (en: string, bn: string): LText => ({ en, bn })
const e = (x: string): LText => ({ en: x, bn: x })
const es = (...xs: string[]) => xs.map(e)

const PATTERN = t('Pattern', 'প্যাটার্ন')
const SERIES = t('Number series', 'সংখ্যার ধারা')
const ODD = t('Odd one out', 'বেমানান কোনটা')
const RIDDLE = t('Riddle', 'ধাঁধা')
const ANALOGY = t('Analogy', 'মিল খোঁজো')
const LOGIC = t('Logic', 'যুক্তি')
const DIRECTION = t('Direction', 'দিক')
const SQUARE = t('Number grid', 'সংখ্যার ছক')

export const QUESTIONS: Question[] = [
  {
    kind: PATTERN, host: '🐵',
    q: t('What comes next in the fruit parade?', 'ফলের মিছিলে এরপর কোনটা আসবে?'),
    visual: ['🍎', '🍌', '🍎', '🍌', '🍎', '❓'],
    options: es('🍎', '🍌', '🍇', '🍓'), answer: 1,
    why: t('Apple, banana, apple, banana… so banana is next!', 'আপেল, কলা, আপেল, কলা… তাই এরপর কলা!'),
  },
  {
    kind: SERIES, host: '🐰',
    q: t('Bunny hops by twos. Where does she land next?', 'খরগোশ দুই দুই লাফ দেয়। এরপর কোথায় নামবে?'),
    visual: ['2', '4', '6', '8', '❓'],
    options: es('9', '10', '12', '16'), answer: 1,
    why: t('Each hop adds 2: 8 + 2 = 10.', 'প্রতি লাফে 2 বাড়ে: 8 + 2 = 10।'),
  },
  {
    kind: ODD, host: '🦉',
    q: t('Which one does NOT belong?', 'কোনটা বাকিদের সঙ্গে মেলে না?'),
    visual: ['🐶', '🐱', '🚗', '🐰'],
    options: es('🐶', '🐱', '🚗', '🐰'), answer: 2,
    why: t('The car is not an animal!', 'গাড়ি তো প্রাণী নয়!'),
  },
  {
    kind: RIDDLE, host: '🐻',
    q: t('I have hands but I cannot clap. What am I?', 'আমার হাত আছে, কিন্তু তালি দিতে পারি না। আমি কী?'),
    visual: ['🤔'],
    options: [t('🧤 Glove', '🧤 দস্তানা'), t('⏰ Clock', '⏰ ঘড়ি'), t('🤖 Robot', '🤖 রোবট'), t('🌳 Tree', '🌳 গাছ')], answer: 1,
    why: t('A clock has hands that point at the time.', 'ঘড়ির কাঁটাকে হাতও বলে, সেগুলো সময় দেখায়।'),
  },
  {
    kind: ANALOGY, host: '🐝',
    q: t('Bird is to nest as bee is to…?', 'পাখির জন্য বাসা, মৌমাছির জন্য…?'),
    visual: ['🐦', '➡️', '🪺', '🐝', '➡️', '❓'],
    options: [t('🌸 Flower', '🌸 ফুল'), t('🍯 Hive', '🍯 মৌচাক'), t('🕸️ Web', '🕸️ জাল'), t('🕳️ Hole', '🕳️ গর্ত')], answer: 1,
    why: t('A bird lives in a nest and a bee lives in a hive.', 'পাখি থাকে বাসায়, আর মৌমাছি থাকে মৌচাকে।'),
  },
  {
    kind: t('Shape pattern', 'আকারের প্যাটার্ন'), host: '🐸',
    q: t('The blue circles are growing! What comes next?', 'নীল গোলক বাড়ছে! এরপর কী আসবে?'),
    visual: ['🔺', '🔵', '🔺', '🔵', '🔵', '🔺', '🔵', '🔵', '🔵', '❓'],
    options: es('🔵', '🔺', '🟩', '⭐'), answer: 1,
    why: t('After each group of circles comes a triangle.', 'প্রতি গোলকের দলের পরে একটা ত্রিভুজ আসে।'),
  },
  {
    kind: LOGIC, host: '🐑',
    q: t('A farmer has 5 sheep. All but 2 run away. How many are left?', 'কৃষকের 5টা ভেড়া। 2টা বাদে সব পালিয়ে গেল। কয়টা রইল?'),
    visual: ['🐑', '🐑', '🐑', '🐑', '🐑'],
    options: es('3', '2', '5', '0'), answer: 1,
    why: t('"All but 2" means 2 stayed behind.', '"2টা বাদে সব" মানে 2টা রয়ে গেছে।'),
  },
  {
    kind: SERIES, host: '🐢',
    q: t('Turtle adds one more each time. What is next?', 'কচ্ছপ প্রতিবার আগের চেয়ে এক বেশি যোগ করে। এরপর কত?'),
    visual: ['1', '3', '6', '10', '15', '❓'],
    options: es('20', '21', '25', '30'), answer: 1,
    why: t('+2, +3, +4, +5, then +6: 15 + 6 = 21.', '+2, +3, +4, +5, তারপর +6: 15 + 6 = 21।'),
  },
  {
    kind: DIRECTION, host: '🐧',
    q: t('Penguin turns the arrow each step. Which way next?', 'পেঙ্গুইন প্রতি ধাপে তীর ঘোরায়। এরপর কোন দিকে?'),
    visual: ['⬆️', '➡️', '⬇️', '⬅️', '⬆️', '❓'],
    options: es('⬅️', '⬇️', '➡️', '⬆️'), answer: 2,
    why: t('The arrow turns clockwise a quarter each time.', 'তীর প্রতিবার ঘড়ির কাঁটার দিকে সিকি পাক ঘোরে।'),
  },
  {
    kind: RIDDLE, host: '🐱',
    q: t('What has keys but cannot open any locks?', 'কী এমন, যার অনেক চাবি আছে কিন্তু তালা খোলে না?'),
    visual: ['🔑', '❓'],
    options: [t('🚪 Door', '🚪 দরজা'), t('🎹 Piano', '🎹 পিয়ানো'), t('📦 Box', '📦 বাক্স'), t('🚗 Car', '🚗 গাড়ি')], answer: 1,
    why: t('A piano has black and white keys for music!', 'পিয়ানোর সাদা-কালো চাবি দিয়ে গান বাজে!'),
  },
  {
    kind: ODD, host: '🦊',
    q: t('Which number is the odd one out?', 'কোন সংখ্যাটা বেমানান?'),
    visual: ['2', '4', '7', '8', '10'],
    options: es('2', '7', '8', '10'), answer: 1,
    why: t('7 is the only odd number. All the others are even.', '7 একমাত্র বিজোড় সংখ্যা। বাকি সব জোড়।'),
  },
  {
    kind: LOGIC, host: '🦒',
    q: t('Tom is taller than Sam. Sam is taller than Ali. Who is the shortest?', 'টম সামের চেয়ে লম্বা। সাম আলীর চেয়ে লম্বা। সবচেয়ে ছোট কে?'),
    visual: ['🧒', '👦', '🧑'],
    options: [t('Tom', 'টম'), t('Sam', 'সাম'), t('Ali', 'আলী'), t('They are the same', 'সবাই সমান')], answer: 2,
    why: t('Tom > Sam > Ali, so Ali is the shortest.', 'টম > সাম > আলী, তাই আলী সবচেয়ে ছোট।'),
  },
  {
    kind: SERIES, host: '🐙',
    q: t('Octopus doubles every time! What comes next?', 'অক্টোপাস প্রতিবার দ্বিগুণ করে! এরপর কত?'),
    visual: ['1', '2', '4', '8', '16', '❓'],
    options: es('24', '32', '20', '64'), answer: 1,
    why: t('Each number doubles: 16 × 2 = 32.', 'প্রতিবার দ্বিগুণ: 16 × 2 = 32।'),
  },
  {
    kind: SQUARE, host: '🐼',
    q: t('Find the missing number in the grid.', 'ছকের হারানো সংখ্যাটা খুঁজে বের করো।'),
    grid: [['2', '4', '6'], ['3', '6', '9'], ['4', '8', '❓']],
    options: es('10', '12', '14', '16'), answer: 1,
    why: t('Each row counts up by its first number: 4, 8, 12.', 'প্রতি সারিতে প্রথম সংখ্যা করে বাড়ে: 4, 8, 12।'),
  },
  {
    kind: RIDDLE, host: '🐘',
    q: t('The more you take, the more you leave behind. What are they?', 'যত বেশি নেবে, তত বেশি পেছনে ফেলে যাবে। এগুলো কী?'),
    visual: ['🚶', '❓'],
    options: [t('📸 Photos', '📸 ছবি'), t('👣 Footsteps', '👣 পায়ের ছাপ'), t('🍪 Cookies', '🍪 বিস্কুট'), t('⏳ Time', '⏳ সময়')], answer: 1,
    why: t('Every step you take leaves a footprint behind!', 'প্রতি পদক্ষেপে পেছনে একটা পায়ের ছাপ পড়ে!'),
  },
  // ---------- 16 to 45 ----------
  {
    kind: SERIES, host: '🦁',
    q: t('Lion counts by fives. What is next?', 'সিংহ পাঁচ পাঁচ করে গোনে। এরপর কত?'),
    visual: ['5', '10', '15', '20', '❓'],
    options: es('22', '25', '30', '35'), answer: 1,
    why: t('Each step adds 5: 20 + 5 = 25.', 'প্রতিবার 5 বাড়ে: 20 + 5 = 25।'),
  },
  {
    kind: SERIES, host: '🐯',
    q: t('Tiger doubles the number each time. What is next?', 'বাঘ প্রতিবার সংখ্যাটা দ্বিগুণ করে। এরপর কত?'),
    visual: ['3', '6', '12', '24', '❓'],
    options: es('36', '48', '30', '60'), answer: 1,
    why: t('24 × 2 = 48.', '24 × 2 = 48।'),
  },
  {
    kind: SERIES, host: '🦆',
    q: t('Duck swims backwards by tens. What is next?', 'হাঁস দশ দশ করে পেছনে সাঁতরায়। এরপর কত?'),
    visual: ['100', '90', '80', '70', '❓'],
    options: es('50', '60', '65', '75'), answer: 1,
    why: t('Each step takes away 10: 70 − 10 = 60.', 'প্রতিবার 10 কমে: 70 − 10 = 60।'),
  },
  {
    kind: SERIES, host: '🐿️',
    q: t('Squirrel stacks nuts in square piles. What is next?', 'কাঠবিড়ালি বর্গ আকারে বাদাম সাজায়। এরপর কত?'),
    visual: ['1', '4', '9', '16', '❓'],
    options: es('20', '24', '25', '36'), answer: 2,
    why: t('1×1, 2×2, 3×3, 4×4, so next is 5×5 = 25.', '1×1, 2×2, 3×3, 4×4, তাই এরপর 5×5 = 25।'),
  },
  {
    kind: SERIES, host: '🦔',
    q: t('Hedgehog adds a bigger number each time. What is next?', 'হেজহগ প্রতিবার আগের চেয়ে বড় সংখ্যা যোগ করে। এরপর কত?'),
    visual: ['2', '3', '5', '8', '12', '❓'],
    options: es('15', '16', '17', '18'), answer: 2,
    why: t('+1, +2, +3, +4, then +5: 12 + 5 = 17.', '+1, +2, +3, +4, তারপর +5: 12 + 5 = 17।'),
  },
  {
    kind: SERIES, host: '🦋',
    q: t('Each number is the sum of the two before it. What is next?', 'প্রতিটা সংখ্যা আগের দুটোর যোগফল। এরপর কত?'),
    visual: ['1', '1', '2', '3', '5', '8', '❓'],
    options: es('11', '12', '13', '15'), answer: 2,
    why: t('5 + 8 = 13.', '5 + 8 = 13।'),
  },
  {
    kind: PATTERN, host: '🐞',
    q: t('Sun and moon take turns. What is next?', 'সূর্য আর চাঁদ পালা করে আসে। এরপর কী?'),
    visual: ['🌞', '🌙', '🌞', '🌙', '🌞', '❓'],
    options: es('🌞', '🌙', '⭐', '☁️'), answer: 1,
    why: t('Day then night, again and again. Night is next.', 'দিনের পর রাত, বারবার। এরপর রাত।'),
  },
  {
    kind: PATTERN, host: '🐨',
    q: t('Two red, one blue, over and over. What is next?', 'দুটো লাল, একটা নীল, বারবার। এরপর কী?'),
    visual: ['🔴', '🔴', '🔵', '🔴', '🔴', '🔵', '🔴', '🔴', '❓'],
    options: es('🔴', '🔵', '🟢', '🟡'), answer: 1,
    why: t('The pattern is red, red, blue. After two reds comes blue.', 'প্যাটার্ন: লাল, লাল, নীল। দুই লালের পর নীল।'),
  },
  {
    kind: PATTERN, host: '🐭',
    q: t('Cat, dog, dog, cat, dog, dog… What is next?', 'বিড়াল, কুকুর, কুকুর, বিড়াল, কুকুর, কুকুর… এরপর কী?'),
    visual: ['🐱', '🐶', '🐶', '🐱', '🐶', '🐶', '🐱', '❓'],
    options: es('🐶', '🐱', '🐭', '🐰'), answer: 0,
    why: t('The cat comes first, then two dogs. A dog is next.', 'আগে একটা বিড়াল, তারপর দুটো কুকুর। এরপর কুকুর।'),
  },
  {
    kind: PATTERN, host: '🦓',
    q: t('The stripes grow by one each time. How many ⭐ come next?', 'প্রতিবার একটা করে বাড়ে। এরপর কয়টা ⭐ আসবে?'),
    visual: ['⭐', '⭐⭐', '⭐⭐⭐', '❓'],
    options: es('⭐⭐', '⭐⭐⭐⭐', '⭐⭐⭐⭐⭐', '⭐'), answer: 1,
    why: t('1, 2, 3, so next is 4 stars.', '1, 2, 3, তাই এরপর 4টা তারা।'),
  },
  {
    kind: ODD, host: '🐰',
    q: t('Which one is NOT a fruit?', 'কোনটা ফল নয়?'),
    visual: ['🍎', '🍌', '🥕', '🍇'],
    options: es('🍎', '🍌', '🥕', '🍇'), answer: 2,
    why: t('A carrot is a vegetable. The rest are fruits.', 'গাজর একটা সবজি। বাকিগুলো ফল।'),
  },
  {
    kind: ODD, host: '🐬',
    q: t('Which one does NOT live in water?', 'কোনটা পানিতে থাকে না?'),
    visual: ['🐟', '🐬', '🦈', '🐦'],
    options: es('🐟', '🐬', '🦈', '🐦'), answer: 3,
    why: t('Birds live in the sky and in trees. The others swim.', 'পাখি থাকে আকাশে আর গাছে। বাকিরা সাঁতার কাটে।'),
  },
  {
    kind: ODD, host: '🦜',
    q: t('Which one is NOT a colour?', 'কোনটা রং নয়?'),
    visual: ['🔴', '🔵', '🐶', '🟢'],
    options: es('🔴', '🔵', '🐶', '🟢'), answer: 2,
    why: t('The dog is an animal. The others are colours.', 'কুকুর একটা প্রাণী। বাকিগুলো রং।'),
  },
  {
    kind: ODD, host: '🐴',
    q: t('Three numbers share a rule. Which one breaks it?', 'তিনটা সংখ্যা একই নিয়মে চলে। কোনটা নিয়ম ভাঙে?'),
    visual: ['3', '6', '9', '10', '12'],
    options: es('6', '9', '10', '12'), answer: 2,
    why: t('3, 6, 9 and 12 are in the 3 times table. 10 is not.', '3, 6, 9 আর 12 তিনের ঘরের নামতায় আছে। 10 নেই।'),
  },
  {
    kind: ANALOGY, host: '🧦',
    q: t('Hand is to glove as foot is to…?', 'হাতের জন্য দস্তানা, পায়ের জন্য…?'),
    visual: ['🖐️', '➡️', '🧤', '🦶', '➡️', '❓'],
    options: [t('🧦 Sock', '🧦 মোজা'), t('🎩 Hat', '🎩 টুপি'), t('👓 Glasses', '👓 চশমা'), t('🧣 Scarf', '🧣 মাফলার')], answer: 0,
    why: t('A glove covers a hand, a sock covers a foot.', 'দস্তানা হাত ঢাকে, মোজা পা ঢাকে।'),
  },
  {
    kind: ANALOGY, host: '🦉',
    q: t('Sun is to day as moon is to…?', 'সূর্য দিনের জন্য, চাঁদ…?'),
    visual: ['☀️', '➡️', '🌅', '🌙', '➡️', '❓'],
    options: [t('Night', 'রাত'), t('Rain', 'বৃষ্টি'), t('Winter', 'শীত'), t('Morning', 'সকাল')], answer: 0,
    why: t('The sun shines by day and the moon by night.', 'সূর্য দিনে আলো দেয়, চাঁদ রাতে।'),
  },
  {
    kind: ANALOGY, host: '🐠',
    q: t('Fish is to water as bird is to…?', 'মাছের জন্য পানি, পাখির জন্য…?'),
    visual: ['🐟', '➡️', '💧', '🐦', '➡️', '❓'],
    options: [t('Sand', 'বালি'), t('Air', 'বাতাস'), t('Rock', 'পাথর'), t('Snow', 'বরফ')], answer: 1,
    why: t('Fish swim in water and birds fly in the air.', 'মাছ পানিতে সাঁতরায়, পাখি বাতাসে উড়ে।'),
  },
  {
    kind: RIDDLE, host: '🐻',
    q: t('What gets wetter the more it dries?', 'কী এমন, যে যত শুকায় তত ভেজা হয়?'),
    visual: ['🤔'],
    options: [t('🧽 Sponge', '🧽 স্পঞ্জ'), t('🛁 Towel', '🛁 তোয়ালে'), t('🌧️ Cloud', '🌧️ মেঘ'), t('🧴 Soap', '🧴 সাবান')], answer: 1,
    why: t('A towel dries you, so the towel gets wet.', 'তোয়ালে গা মুছে শুকায়, আর নিজে ভিজে যায়।'),
  },
  {
    kind: RIDDLE, host: '🐶',
    q: t('I am tall when I am young and short when I am old. What am I?', 'ছোটবেলায় আমি লম্বা, বুড়ো হলে ছোট। আমি কী?'),
    visual: ['🔥', '❓'],
    options: [t('🕯️ Candle', '🕯️ মোমবাতি'), t('🌳 Tree', '🌳 গাছ'), t('🧍 Person', '🧍 মানুষ'), t('🏔️ Mountain', '🏔️ পাহাড়')], answer: 0,
    why: t('A candle burns down and gets shorter and shorter.', 'মোমবাতি জ্বলতে জ্বলতে ছোট হয়ে যায়।'),
  },
  {
    kind: RIDDLE, host: '🐒',
    q: t('What goes up every year but never comes down?', 'কী এমন, যা প্রতি বছর বাড়ে কিন্তু কখনো কমে না?'),
    visual: ['🎂', '❓'],
    options: [t('🎈 Balloon', '🎈 বেলুন'), t('🌡️ Heat', '🌡️ গরম'), t('🎂 Your age', '🎂 তোমার বয়স'), t('🪁 Kite', '🪁 ঘুড়ি')], answer: 2,
    why: t('Your age grows every birthday.', 'প্রতি জন্মদিনে তোমার বয়স বাড়ে।'),
  },
  {
    kind: RIDDLE, host: '🐮',
    q: t('What has a neck but no head?', 'কী এমন, যার গলা আছে কিন্তু মাথা নেই?'),
    visual: ['🤔'],
    options: [t('🍼 Bottle', '🍼 বোতল'), t('🧸 Teddy', '🧸 টেডি'), t('🪑 Chair', '🪑 চেয়ার'), t('🥁 Drum', '🥁 ঢোল')], answer: 0,
    why: t('A bottle has a neck at the top.', 'বোতলের ওপরে গলা থাকে।'),
  },
  {
    kind: RIDDLE, host: '🦘',
    q: t('What has four legs but cannot walk?', 'কী এমন, যার চার পা আছে কিন্তু হাঁটতে পারে না?'),
    visual: ['🤔'],
    options: [t('🐕 Dog', '🐕 কুকুর'), t('🪑 Table', '🪑 টেবিল'), t('🐢 Turtle', '🐢 কচ্ছপ'), t('🕷️ Spider', '🕷️ মাকড়সা')], answer: 1,
    why: t('A table has four legs but stays in place.', 'টেবিলের চার পা আছে, কিন্তু সে এক জায়গায় থাকে।'),
  },
  {
    kind: LOGIC, host: '🍎',
    q: t('You have 3 apples and you take away 2. How many do YOU have?', 'তোমার 3টা আপেল আছে, তুমি 2টা নিয়ে নিলে। তোমার কাছে কয়টা?'),
    visual: ['🍎', '🍎', '🍎'],
    options: es('1', '2', '3', '5'), answer: 1,
    why: t('You took 2, so you have 2!', 'তুমি 2টা নিয়েছ, তাই তোমার কাছে 2টা!'),
  },
  {
    kind: LOGIC, host: '👧',
    q: t("Rita's mum has 4 children: Anu, Babu, Mitu and…?", 'রিতার মায়ের চার সন্তান: অনু, বাবু, মিতু আর…?'),
    visual: ['👧', '👦', '🧒', '❓'],
    options: [t('Mum', 'মা'), t('Rita', 'রিতা'), t('Dad', 'বাবা'), t('Nobody', 'কেউ না')], answer: 1,
    why: t("It says Rita's mum, so Rita is the 4th child.", 'রিতার মা বলা আছে, তাই রিতাই চতুর্থ সন্তান।'),
  },
  {
    kind: LOGIC, host: '⚖️',
    q: t('Which is heavier: 1 kg of feathers or 1 kg of stones?', 'কোনটা বেশি ভারী: 1 কেজি পালক নাকি 1 কেজি পাথর?'),
    visual: ['🪶', '⚖️', '🪨'],
    options: [t('Feathers', 'পালক'), t('Stones', 'পাথর'), t('They weigh the same', 'দুটোই সমান'), t("Can't tell", 'বলা যায় না')], answer: 2,
    why: t('Both are 1 kilogram!', 'দুটোই 1 কেজি!'),
  },
  {
    kind: LOGIC, host: '📅',
    q: t('Today is Monday. What day is it in 2 days?', 'আজ সোমবার। 2 দিন পরে কী বার?'),
    visual: ['📅', '➡️', '➡️', '❓'],
    options: [t('Tuesday', 'মঙ্গলবার'), t('Wednesday', 'বুধবার'), t('Thursday', 'বৃহস্পতিবার'), t('Sunday', 'রবিবার')], answer: 1,
    why: t('Monday, Tuesday, Wednesday: two days later is Wednesday.', 'সোমবার, মঙ্গলবার, বুধবার: দুই দিন পরে বুধবার।'),
  },
  {
    kind: LOGIC, host: '🐧',
    q: t('Which number is bigger than 7 but smaller than 9?', 'কোন সংখ্যা 7 এর চেয়ে বড় কিন্তু 9 এর চেয়ে ছোট?'),
    visual: ['7', '❓', '9'],
    options: es('6', '8', '10', '7'), answer: 1,
    why: t('8 sits right between 7 and 9.', '8 ঠিক 7 আর 9 এর মাঝখানে।'),
  },
  {
    kind: LOGIC, host: '🐕',
    q: t('How many legs do 3 dogs have all together?', '3টা কুকুরের মোট কয়টা পা?'),
    visual: ['🐕', '🐕', '🐕'],
    options: es('9', '10', '12', '14'), answer: 2,
    why: t('4 + 4 + 4 = 12 legs.', '4 + 4 + 4 = 12টা পা।'),
  },
  {
    kind: SQUARE, host: '🐯',
    q: t('Find the missing number in the times-table grid.', 'নামতার ছকের হারানো সংখ্যাটা খুঁজে বের করো।'),
    grid: [['1', '2', '3'], ['2', '4', '6'], ['3', '6', '❓']],
    options: es('8', '9', '10', '12'), answer: 1,
    why: t('Row 3 is the 3 times table: 3, 6, 9.', 'তৃতীয় সারি তিনের নামতা: 3, 6, 9।'),
  },
  {
    kind: SQUARE, host: '🦊',
    q: t('Look at how the numbers grow across and down. What is missing?', 'ডানে আর নিচে সংখ্যাগুলো কীভাবে বাড়ছে দেখো। কী হারিয়েছে?'),
    grid: [['10', '20', '30'], ['11', '21', '31'], ['12', '22', '❓']],
    options: es('23', '32', '42', '33'), answer: 1,
    why: t('Going right adds 10 and going down adds 1: 22 + 10 = 32.', 'ডানে গেলে 10 বাড়ে, নিচে গেলে 1 বাড়ে: 22 + 10 = 32।'),
  },
  {
    kind: DIRECTION, host: '🐢',
    q: t('The arrow now turns the other way. Which way next?', 'এবার তীর উল্টো দিকে ঘোরে। এরপর কোন দিকে?'),
    visual: ['⬆️', '⬅️', '⬇️', '➡️', '⬆️', '❓'],
    options: es('⬆️', '⬅️', '⬇️', '➡️'), answer: 1,
    why: t('The arrow turns anticlockwise a quarter each time.', 'তীর প্রতিবার ঘড়ির কাঁটার উল্টো দিকে সিকি পাক ঘোরে।'),
  },
]
