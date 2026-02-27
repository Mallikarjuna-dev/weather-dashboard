import { useDispatch, useSelector } from 'react-redux'
import { toggleUnit, fetchWeather } from '../features/weatherSlice'

export default function TemperatureToggle() {
  const dispatch = useDispatch()
  const unit = useSelector((state) => state.weather.unit)
  const cities = useSelector((state) => Object.keys(state.weather.data))

  const handleToggle = () => {
    dispatch(toggleUnit())

    cities.forEach((city) => {
      dispatch(fetchWeather(city))
    })
  }

  return (
    <button onClick={handleToggle}>
      Switch to {unit === 'metric' ? '°F' : '°C'}
    </button>
  )
}
