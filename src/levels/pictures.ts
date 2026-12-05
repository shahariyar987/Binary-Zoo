// 75 friendly pictures. Emoji keep the game asset-free and render in full colour.
export type Picture = { e: string; n: string; bn: string }
export const PICTURES: Picture[] = [
  { e: '🐶', n: 'Dog', bn: 'কুকুর' }, { e: '🐱', n: 'Cat', bn: 'বিড়াল' }, { e: '🐭', n: 'Mouse', bn: 'ইঁদুর' }, { e: '🐰', n: 'Rabbit', bn: 'খরগোশ' },
  { e: '🦊', n: 'Fox', bn: 'শিয়াল' }, { e: '🐻', n: 'Bear', bn: 'ভালুক' }, { e: '🐼', n: 'Panda', bn: 'পান্ডা' }, { e: '🐨', n: 'Koala', bn: 'কোয়ালা' },
  { e: '🐯', n: 'Tiger', bn: 'বাঘ' }, { e: '🦁', n: 'Lion', bn: 'সিংহ' }, { e: '🐮', n: 'Cow', bn: 'গরু' }, { e: '🐷', n: 'Pig', bn: 'শূকর' },
  { e: '🐸', n: 'Frog', bn: 'ব্যাঙ' }, { e: '🐵', n: 'Monkey', bn: 'বানর' }, { e: '🐔', n: 'Chicken', bn: 'মুরগি' }, { e: '🐧', n: 'Penguin', bn: 'পেঙ্গুইন' },
  { e: '🦉', n: 'Owl', bn: 'পেঁচা' }, { e: '🦆', n: 'Duck', bn: 'হাঁস' }, { e: '🐴', n: 'Horse', bn: 'ঘোড়া' }, { e: '🦄', n: 'Unicorn', bn: 'ইউনিকর্ন' },
  { e: '🐝', n: 'Bee', bn: 'মৌমাছি' }, { e: '🐛', n: 'Caterpillar', bn: 'শুঁয়োপোকা' }, { e: '🦋', n: 'Butterfly', bn: 'প্রজাপতি' }, { e: '🐌', n: 'Snail', bn: 'শামুক' },
  { e: '🐞', n: 'Ladybug', bn: 'লেডিবাগ' }, { e: '🐢', n: 'Turtle', bn: 'কচ্ছপ' }, { e: '🐍', n: 'Snake', bn: 'সাপ' }, { e: '🦖', n: 'Dinosaur', bn: 'ডাইনোসর' },
  { e: '🐙', n: 'Octopus', bn: 'অক্টোপাস' }, { e: '🦀', n: 'Crab', bn: 'কাঁকড়া' }, { e: '🐠', n: 'Fish', bn: 'মাছ' }, { e: '🐬', n: 'Dolphin', bn: 'ডলফিন' },
  { e: '🐳', n: 'Whale', bn: 'তিমি' }, { e: '🦈', n: 'Shark', bn: 'হাঙর' }, { e: '🐊', n: 'Crocodile', bn: 'কুমির' }, { e: '🦒', n: 'Giraffe', bn: 'জিরাফ' },
  { e: '🐘', n: 'Elephant', bn: 'হাতি' }, { e: '🦓', n: 'Zebra', bn: 'জেব্রা' }, { e: '🦘', n: 'Kangaroo', bn: 'ক্যাঙ্গারু' }, { e: '🐿️', n: 'Squirrel', bn: 'কাঠবিড়ালি' },
  { e: '🦔', n: 'Hedgehog', bn: 'হেজহগ' }, { e: '🦩', n: 'Flamingo', bn: 'ফ্লামিঙ্গো' }, { e: '🦜', n: 'Parrot', bn: 'টিয়া পাখি' }, { e: '🐑', n: 'Sheep', bn: 'ভেড়া' },
  { e: '🐐', n: 'Goat', bn: 'ছাগল' }, { e: '🐪', n: 'Camel', bn: 'উট' }, { e: '🍎', n: 'Apple', bn: 'আপেল' }, { e: '🍌', n: 'Banana', bn: 'কলা' },
  { e: '🍇', n: 'Grapes', bn: 'আঙুর' }, { e: '🍓', n: 'Strawberry', bn: 'স্ট্রবেরি' }, { e: '🍉', n: 'Watermelon', bn: 'তরমুজ' }, { e: '🍍', n: 'Pineapple', bn: 'আনারস' },
  { e: '🥕', n: 'Carrot', bn: 'গাজর' }, { e: '🌽', n: 'Corn', bn: 'ভুট্টা' }, { e: '🍕', n: 'Pizza', bn: 'পিৎজা' }, { e: '🍦', n: 'Ice cream', bn: 'আইসক্রিম' },
  { e: '🎂', n: 'Cake', bn: 'কেক' }, { e: '🍩', n: 'Donut', bn: 'ডোনাট' }, { e: '🚗', n: 'Car', bn: 'গাড়ি' }, { e: '🚌', n: 'Bus', bn: 'বাস' },
  { e: '🚂', n: 'Train', bn: 'ট্রেন' }, { e: '✈️', n: 'Airplane', bn: 'উড়োজাহাজ' }, { e: '🚀', n: 'Rocket', bn: 'রকেট' }, { e: '🚲', n: 'Bicycle', bn: 'সাইকেল' },
  { e: '⛵', n: 'Boat', bn: 'নৌকা' }, { e: '🚁', n: 'Helicopter', bn: 'হেলিকপ্টার' }, { e: '⚽', n: 'Ball', bn: 'বল' }, { e: '🎈', n: 'Balloon', bn: 'বেলুন' },
  { e: '🪁', n: 'Kite', bn: 'ঘুড়ি' }, { e: '🧸', n: 'Teddy bear', bn: 'টেডি বিয়ার' }, { e: '🌈', n: 'Rainbow', bn: 'রংধনু' }, { e: '🌙', n: 'Moon', bn: 'চাঁদ' },
  { e: '⭐', n: 'Star', bn: 'তারা' }, { e: '🌻', n: 'Sunflower', bn: 'সূর্যমুখী' }, { e: '🌳', n: 'Tree', bn: 'গাছ' },
]
