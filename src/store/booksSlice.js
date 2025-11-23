import { createSlice } from '@reduxjs/toolkit'
import initialBooks from '../utilities/dummyData'

const LOCAL_KEY = 'bookstore.books'

function loadInitialBooks() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore JSON errors and fall back
  }
  return initialBooks
}

function persistBooks(items) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items))
  } catch {
    // ignore storage errors
  }
}

const booksSlice = createSlice({
  name: 'books',
  initialState: {
    items: loadInitialBooks()
  },
  reducers: {
    addBook(state, action) {
      // add new book at the beginning so it shows first in lists
      state.items.unshift(action.payload)
      persistBooks(state.items)
    },
    // removeBook(state, action) {
    //   const id = action.payload
    //   state.items = state.items.filter(b => b.id !== id)
    //   persistBooks(state.items)
    // }
  }
})

export const { addBook, removeBook } = booksSlice.actions
export default booksSlice.reducer
export { persistBooks, LOCAL_KEY }
