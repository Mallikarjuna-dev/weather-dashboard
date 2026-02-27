// import { useSelector } from 'react-redux'
// import SearchBar from '../components/SearchBar'
// import CityCard from '../components/CityCard'

// export default function Dashboard() {
//   const weather = useSelector((state) => state.weather.data)

//   return (
//     <div className='container'>
//       <h1>Weather Analytics Dashboard</h1>
//       <SearchBar />

//       <div style={{ display: 'flex', flexWrap: 'wrap' }}>
//         {Object.keys(weather).map((city) => (
//           <CityCard key={city} city={city} data={weather[city]} />
//         ))}
//       </div>
//     </div>
//   )
// }

import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchWeather } from '../features/weatherSlice'
import SearchBar from '../components/SearchBar'
import CityCard from '../components/CityCard'

export default function Dashboard() {
  const dispatch = useDispatch()

  const weather = useSelector((state) => state.weather.data)
  const favorites = useSelector((state) => state.favorites)

  // 🔄 Auto fetch favorite cities on first load
  useEffect(() => {
    favorites.forEach((city) => {
      if (!weather[city]) {
        dispatch(fetchWeather(city))
      }
    })
  }, [favorites, dispatch])

  return (
    <div className='container'>
      <h1>Weather Analytics Dashboard</h1>

      <SearchBar />

      <h3>⭐ Favorite Cities</h3>

      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {favorites.map((city) =>
          weather[city] ? (
            <CityCard key={city} city={city} data={weather[city]} />
          ) : null,
        )}
      </div>
      <hr />
      <h3>Recently searched cities..</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {Object.keys(weather).map((city) => (
          <CityCard key={city} city={city} data={weather[city]} />
        ))}
      </div>
    </div>
  )
}
