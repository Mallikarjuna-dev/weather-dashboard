import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addFavorite, removeFavorite } from '../features/favoritesSlice'

export default function CityCard({ city, data }) {
  const dispatch = useDispatch()
  const favorites = useSelector((state) => state.favorites)

  const isFavorite = favorites.includes(city)

  const current = data.list[0]

  const handleFavorite = (e) => {
    e.preventDefault() // prevent Link navigation

    if (isFavorite) {
      dispatch(removeFavorite(city))
    } else {
      dispatch(addFavorite(city))
    }
  }

  return (
    <Link
      to={`/city/${city}`}
      style={{ textDecoration: 'none', color: 'white' }}
    >
      <div className='card'>
        <h3>{city}</h3>

        <h2>{current.main.temp}°</h2>
        <p>{current.weather[0].description}</p>
        <p>Humidity: {current.main.humidity}%</p>
        <p>Wind: {current.wind.speed}</p>

        <button onClick={handleFavorite}>
          {isFavorite ? '💔 Remove' : '❤️ Favorite'}
        </button>
      </div>
    </Link>
  )
}
