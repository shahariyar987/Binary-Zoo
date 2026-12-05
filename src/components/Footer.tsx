import { useState } from 'react'
import { useLang } from '../lib/i18n'

// To change the creator, edit AUTHOR and replace public/author.jpg with another photo.
const AUTHOR = { en: 'Shahariyar', bn: 'শাহারিয়ার' }
const YEAR = new Date().getFullYear()
const PORTFOLIO = 'https://srislam.vercel.app/'

export default function Footer() {
  const [hasPhoto, setHasPhoto] = useState(true)
  const { t, tx } = useLang()
  const name = tx(AUTHOR)
  return (
    <footer className="credit">
      <a href={PORTFOLIO} target="_blank" rel="noopener noreferrer" aria-label={name} className="credit-link">
        {hasPhoto ? (
          <img className="credit-pic" src={`${import.meta.env.BASE_URL}author.jpg`} alt={name} onError={() => setHasPhoto(false)} />
        ) : (
          <span className="credit-pic initial">{name[0]}</span>
        )}
      </a>
      <span>
        {t('madeWith')}{' '}
        <a href={PORTFOLIO} target="_blank" rel="noopener noreferrer" className="credit-link">
          <b>{name}</b>
        </a>{' '}
        · © {YEAR}{' '}
        <a href={PORTFOLIO} target="_blank" rel="noopener noreferrer" className="credit-link">
          {name}
        </a>
        . {t('rights')}
      </span>
    </footer>
  )
}
