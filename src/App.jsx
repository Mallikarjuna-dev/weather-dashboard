import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import './App.css'
import Dashboard from './pages/Dashboard'
import CityWise from './pages/CityWise'
import Navbar from './components/Navbar'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/city/:name' element={<CityWise />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
