// Pure logic of the app: no React, no browser. Easy to test.
export type Card = { id: string; word: string; translation: string; known: boolean }

export type Refusal = 'emptyField' | 'duplicate'

// Why the word cannot be added, or null if it can.
export function refusal(cards: Card[], word: string, translation: string): Refusal | null {
  const w = word.trim().toLowerCase()
  if (!w || !translation.trim()) return 'emptyField'
  if (cards.some((c) => c.word.toLowerCase() === w)) return 'duplicate'
  return null
}

export function addCard(cards: Card[], word: string, translation: string, id: string): Card[] {
  if (refusal(cards, word, translation)) return cards
  return [...cards, { id, word: word.trim(), translation: translation.trim(), known: false }]
}

export function mark(cards: Card[], id: string, known: boolean): Card[] {
  return cards.map((c) => (c.id === id ? { ...c, known } : c))
}

export function learned(cards: Card[]): number {
  return cards.filter((c) => c.known).length
}

// The next card to study: first a card that is not known yet, after the given position.
export function nextIndex(cards: Card[], from: number): number {
  if (cards.length === 0) return -1
  for (let step = 1; step <= cards.length; step++) {
    const i = (from + step) % cards.length
    if (!cards[i].known) return i
  }
  return (from + 1) % cards.length
}
