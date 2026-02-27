import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

export default function ForecastChart({ data }) {
  const chartData = data.list.slice(0, 12).map((item) => ({
    time: item.dt_txt,
    temp: item.main.temp,
  }))

  return (
    <ResponsiveContainer width='100%' height={400}>
      <LineChart data={chartData}>
        <XAxis dataKey='time' hide />
        <YAxis />
        <Tooltip />
        <Line type='monotone' dataKey='temp' stroke='#ff9966' />
      </LineChart>
    </ResponsiveContainer>
  )
}
