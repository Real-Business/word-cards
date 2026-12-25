import { describe, expect, it } from 'vitest'
import { addCard, learned, mark, nextIndex, refusal, type Card } from './cards'

const two: Card[] = [
  { id: 'a', word: 'ջուր', translation: 'вода', known: false },
  { id: 'b', word: 'տուն', translation: 'дом', known: false },
]

describe('cards', () => {
  it('adds a word with its translation', () => {
    const cs = addCard([], ' բարև ', ' привет ', 'x')
    expect(cs).toEqual([{ id: 'x', word: 'բարև', translation: 'привет', known: false }])
  })

  it('does not add an empty word or the same word twice', () => {
    expect(addCard(two, '', 'дом', 'x')).toBe(two)
    expect(addCard(two, 'ՏՈՒՆ', 'дом', 'x')).toBe(two)
  })

  it('says why a word is refused', () => {
    expect(refusal(two, '   ', 'дом')).toBe('emptyField')
    expect(refusal(two, 'գիրք', '   ')).toBe('emptyField')
    expect(refusal(two, ' ՏՈՒՆ ', 'дом')).toBe('duplicate')
    expect(refusal(two, 'տուն', '')).toBe('emptyField')
    expect(refusal(two, 'գիրք', 'книга')).toBeNull()
  })

  it('marks a card as known and counts learned words', () => {
    const cs = mark(two, 'b', true)
    expect(cs[1].known).toBe(true)
    expect(learned(cs)).toBe(1)
  })

  it('goes to the next card that is not known yet', () => {
    const cs = mark(two, 'b', true)
    expect(nextIndex(cs, 0)).toBe(0)
    expect(nextIndex([], 0)).toBe(-1)
  })
})
