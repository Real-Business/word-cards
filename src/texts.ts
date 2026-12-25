export type Lang = 'ru' | 'hy'

export const TEXTS = {
  ru: {
    title: 'Карточки слов', learned: (n: number, all: number) => `Выучено ${n} из ${all}`,
    word: 'Слово', translation: 'Перевод', add: 'Добавить',
    show: 'Показать перевод', know: 'Знаю', dontKnow: 'Не знаю',
    myWords: 'Мои слова', empty: 'Добавьте первое слово.',
  },
  hy: {
    title: 'Բառերի քարտեր', learned: (n: number, all: number) => `Սովորած է ${n}-ը ${all}-ից`,
    word: 'Բառ', translation: 'Թարգմանություն', add: 'Ավելացնել',
    show: 'Ցույց տալ թարգմանությունը', know: 'Գիտեմ', dontKnow: 'Չգիտեմ',
    myWords: 'Իմ բառերը', empty: 'Ավելացրեք առաջին բառը։',
  },
} as const
