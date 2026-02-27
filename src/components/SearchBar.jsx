import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { fetchWeather } from '../features/weatherSlice'

export default function SearchBar() {
  const [city, setCity] = useState('')
  const dispatch = useDispatch()

  const handleSearch = () => {
    if (!city) return
    dispatch(fetchWeather(city))
    setCity('')
  }

  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder='Search city...'
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  )
}
