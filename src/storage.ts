import type { Card } from './cards'

const KEY = 'word-cards.v1'

export const EXAMPLE: Card[] = [
  { id: 'ex-1', word: 'բարև', translation: 'привет', known: false },
  { id: 'ex-2', word: 'ջուր', translation: 'вода', known: false },
  { id: 'ex-3', word: 'շնորհակալություն', translation: 'спасибо', known: false },
]

export function load(store: Pick<Storage, 'getItem'> = localStorage): Card[] {
  try {
    const raw = store.getItem(KEY)
    if (!raw) return EXAMPLE
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : EXAMPLE
  } catch {
    return EXAMPLE
  }
}

export function save(cards: Card[], store: Pick<Storage, 'setItem'> = localStorage): void {
  store.setItem(KEY, JSON.stringify(cards))
}
