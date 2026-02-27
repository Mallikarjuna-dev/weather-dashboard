import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import ForecastChart from '../components/ForecastChart'

export default function CityDetails() {
  const { name } = useParams()
  const data = useSelector((state) => state.weather.data[name])

  if (!data) return <h2 style={{ padding: 20 }}>No Data Found</h2>

  return (
    <div style={{ padding: 20 }}>
      <h1>{name} Forecast</h1>
      <ForecastChart data={data} />
    </div>
  )
}
