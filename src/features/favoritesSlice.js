import { createSlice } from '@reduxjs/toolkit'

const saved = JSON.parse(localStorage.getItem('favorites')) || []

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: saved,
  reducers: {
    addFavorite: (state, action) => {
      if (!state.includes(action.payload)) {
        state.push(action.payload)
        localStorage.setItem('favorites', JSON.stringify(state))
      }
    },
    removeFavorite: (state, action) => {
      const updated = state.filter((city) => city !== action.payload)
      localStorage.setItem('favorites', JSON.stringify(updated))
      return updated
    },
  },
})

export const { addFavorite, removeFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer
