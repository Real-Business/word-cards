// Pure logic of the app: no React, no browser. Easy to test.
export type Card = { id: string; word: string; translation: string; known: boolean }

export function addCard(cards: Card[], word: string, translation: string, id: string): Card[] {
  const w = word.trim()
  const t = translation.trim()
  if (!w || !t) return cards
  if (cards.some((c) => c.word.toLowerCase() === w.toLowerCase())) return cards
  return [...cards, { id, word: w, translation: t, known: false }]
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
