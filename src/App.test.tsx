// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from './App'

beforeEach(() => localStorage.clear())
afterEach(cleanup)

it('shows the translation, then counts a known word', () => {
  render(<App />)
  expect(screen.getByText('Выучено 0 из 3')).toBeTruthy()
  fireEvent.click(screen.getByText('Показать перевод'))
  expect(screen.getAllByText('привет').length).toBeGreaterThan(0)
  fireEvent.click(screen.getByText('Знаю'))
  expect(screen.getByText('Выучено 1 из 3')).toBeTruthy()
})

it('adds a new word to the list', () => {
  render(<App />)
  fireEvent.change(screen.getByLabelText('Слово'), { target: { value: 'տուն' } })
  fireEvent.change(screen.getByLabelText('Перевод'), { target: { value: 'дом' } })
  fireEvent.click(screen.getByText('Добавить'))
  expect(screen.getByText('տուն')).toBeTruthy()
  expect(screen.getByText('Выучено 0 из 4')).toBeTruthy()
})

it('switches the screen to Armenian', () => {
  render(<App />)
  fireEvent.click(screen.getByText('HY'))
  expect(screen.getByText('Բառերի քարտեր')).toBeTruthy()
})

function type(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}

function valueOf(label: string) {
  return (screen.getByLabelText(label) as HTMLInputElement).value
}

it.each([
  ['', 'дом'],
  ['տուն', ''],
  ['   ', 'дом'],
  ['տուն', '   '],
])('refuses an empty field and keeps the typed text (%j, %j)', (word, translation) => {
  render(<App />)
  type('Слово', word)
  type('Перевод', translation)
  fireEvent.click(screen.getByText('Добавить'))
  expect(screen.getByRole('alert').textContent).toBe('Заполните оба поля: слово и перевод.')
  expect(valueOf('Слово')).toBe(word)
  expect(valueOf('Перевод')).toBe(translation)
  expect(screen.getByText('Выучено 0 из 3')).toBeTruthy()
})

it('refuses a word that is already in the list and keeps the typed text', () => {
  render(<App />)
  type('Слово', ' ՋՈՒՐ ')
  type('Перевод', 'водичка')
  fireEvent.click(screen.getByText('Добавить'))
  expect(screen.getByRole('alert').textContent).toBe('Такое слово уже есть в списке.')
  expect(valueOf('Слово')).toBe(' ՋՈՒՐ ')
  expect(valueOf('Перевод')).toBe('водичка')
  expect(screen.getByText('Выучено 0 из 3')).toBeTruthy()
})

it('shows the empty-field message for a duplicate word without a translation', () => {
  render(<App />)
  type('Слово', 'ջուր')
  fireEvent.click(screen.getByText('Добавить'))
  expect(screen.getByRole('alert').textContent).toBe('Заполните оба поля: слово и перевод.')
})

it.each(['Слово', 'Перевод'])('removes the message when the field "%s" is edited', (field) => {
  render(<App />)
  fireEvent.click(screen.getByText('Добавить'))
  expect(screen.getByRole('alert')).toBeTruthy()
  type(field, 'ա')
  expect(screen.queryByRole('alert')).toBeNull()
})

it('clears both fields and shows no message once the word is added', () => {
  render(<App />)
  type('Слово', 'ջուր')
  type('Перевод', 'вода')
  fireEvent.click(screen.getByText('Добавить'))
  expect(screen.getByRole('alert')).toBeTruthy()
  type('Слово', 'գիրք')
  type('Перевод', 'книга')
  fireEvent.click(screen.getByText('Добавить'))
  expect(screen.getByText('գիրք')).toBeTruthy()
  expect(valueOf('Слово')).toBe('')
  expect(valueOf('Перевод')).toBe('')
  expect(screen.queryByRole('alert')).toBeNull()
})

it.each([
  ['', 'Լրացրեք երկու դաշտն էլ՝ բառը և թարգմանությունը։'],
  ['ջուր', 'Այս բառն արդեն ցանկում է։'],
])('changes the message with the language and keeps the typed text (%j)', (word, message) => {
  render(<App />)
  type('Слово', word)
  type('Перевод', word && 'вода')
  fireEvent.click(screen.getByText('Добавить'))
  fireEvent.click(screen.getByText('HY'))
  expect(screen.getByRole('alert').textContent).toBe(message)
  expect(valueOf('Բառ')).toBe(word)
  expect(valueOf('Թարգմանություն')).toBe(word && 'вода')
})
