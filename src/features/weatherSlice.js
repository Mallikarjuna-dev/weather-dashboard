import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_WEATHER_KEY

export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (city, { getState }) => {
    const { weather } = getState()
    const cached = weather.cache[city]
    const now = Date.now()

    if (cached && now - cached.timestamp < 60000) {
      return cached.data
    }

    const unit = weather.unit

    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=${unit}`,
    )

    return res.data
  },
)

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    data: {},
    cache: {},
    unit: 'metric',
    status: 'idle',
  },
  reducers: {
    toggleUnit: (state) => {
      state.unit = state.unit === 'metric' ? 'imperial' : 'metric'
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        const city = action.meta.arg
        state.data[city] = action.payload
        state.cache[city] = {
          data: action.payload,
          timestamp: Date.now(),
        }
        state.status = 'success'
      })
  },
})

export const { toggleUnit } = weatherSlice.actions
export default weatherSlice.reducer
