import type { ReactNode } from 'react'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Background from './components/Background'
import Footer from './components/Footer'
import Landing from './screens/Landing'
import Home from './screens/Home'
import FocusMap from './screens/FocusMap'
import Trophies from './screens/Trophies'
import LevelFrame from './components/LevelFrame'
import IQTest from './iq/IQTest'
import { LEVELS } from './levels'
import { sfx } from './lib/sound'

type Screen = { name: 'landing' } | { name: 'home' } | { name: 'map' } | { name: 'level'; id: number } | { name: 'iq' } | { name: 'trophies'; from: 'home' | 'map' }

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'landing' })
  const go = (s: Screen) => {
    sfx.whoosh()
    setScreen(s)
  }

  let view: ReactNode
  let key: string = screen.name
  switch (screen.name) {
    case 'landing':
      view = <Landing onStart={() => go({ name: 'home' })} />
      break
    case 'home':
      view = <Home onFocus={() => go({ name: 'map' })} onIQ={() => go({ name: 'iq' })} onTrophies={() => go({ name: 'trophies', from: 'home' })} onBack={() => go({ name: 'landing' })} />
      break
    case 'map':
      view = <FocusMap onPick={(id) => go({ name: 'level', id })} onBack={() => go({ name: 'home' })} />
      break
    case 'level': {
      const meta = LEVELS.find((l) => l.id === screen.id)!
      const next = LEVELS.find((l) => l.id === screen.id + 1)
      key = `level-${screen.id}`
      view = <LevelFrame meta={meta} onExit={() => go({ name: 'map' })} onNext={next ? () => go({ name: 'level', id: next.id }) : undefined} />
      break
    }
    case 'iq':
      view = <IQTest onExit={() => go({ name: 'home' })} />
      break
    case 'trophies':
      view = <Trophies onBack={() => go({ name: 'home' })} />
      break
  }

  const theme = screen.name === 'iq' ? 'space' : screen.name === 'map' || screen.name === 'level' ? 'jungle' : 'sky'

  return (
    <div className="app">
      <Background theme={theme} />
      <AnimatePresence mode="wait">
        <motion.main
          key={key}
          className="main"
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.08, y: -30 }}
          transition={{ duration: 0.35 }}
        >
          {view}
        </motion.main>
      </AnimatePresence>
      {screen.name !== 'level' && <Footer />}
    </div>
  )
}
