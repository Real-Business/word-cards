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
