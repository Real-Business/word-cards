import { useEffect, useState } from 'react'
import { addCard, learned, mark, nextIndex, type Card } from './cards'
import { load, save } from './storage'
import { TEXTS, type Lang } from './texts'
import './App.css'

export default function App() {
  const [cards, setCards] = useState<Card[]>(() => load())
  const [lang, setLang] = useState<Lang>('ru')
  const [pos, setPos] = useState(0)
  const [open, setOpen] = useState(false)
  const [word, setWord] = useState('')
  const [translation, setTranslation] = useState('')
  const t = TEXTS[lang]

  useEffect(() => save(cards), [cards])

  const current = cards[pos]

  function onAdd(e: React.FormEvent) {
    e.preventDefault()
    setCards((cs) => addCard(cs, word, translation, `w-${Date.now()}`))
    setWord('')
    setTranslation('')
  }

  function answer(known: boolean) {
    if (!current) return
    const updated = mark(cards, current.id, known)
    setCards(updated)
    setOpen(false)
    setPos(Math.max(0, nextIndex(updated, pos)))
  }

  return (
    <main className="app">
      <header>
        <h1>{t.title}</h1>
        <span className="progress">{t.learned(learned(cards), cards.length)}</span>
        <button className="lang" onClick={() => setLang(lang === 'ru' ? 'hy' : 'ru')}>
          {lang === 'ru' ? 'HY' : 'RU'}
        </button>
      </header>

      {current ? (
        <section className="study">
          <button className={`card ${open ? 'open' : ''}`} onClick={() => setOpen(!open)}>
            <span className="word">{current.word}</span>
            <span className="hint">{open ? current.translation : t.show}</span>
          </button>
          <div className="answers">
            <button onClick={() => answer(false)}>{t.dontKnow}</button>
            <button className="yes" onClick={() => answer(true)}>{t.know}</button>
          </div>
        </section>
      ) : (
        <p>{t.empty}</p>
      )}

      <form onSubmit={onAdd}>
        <input aria-label={t.word} placeholder={t.word} value={word} onChange={(e) => setWord(e.target.value)} />
        <input aria-label={t.translation} placeholder={t.translation} value={translation} onChange={(e) => setTranslation(e.target.value)} />
        <button type="submit">{t.add}</button>
      </form>

      <h2>{t.myWords}</h2>
      <ul className="list">
        {cards.map((c) => (
          <li key={c.id}>
            <b>{c.word}</b> <span>{c.translation}</span> <i>{c.known ? '✓' : '·'}</i>
          </li>
        ))}
      </ul>
    </main>
  )
}
