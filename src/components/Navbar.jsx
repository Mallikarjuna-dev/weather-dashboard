import { Link } from 'react-router-dom'
import TemperatureToggle from './Temp'

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <Link to='/' style={styles.logo}>
        🌦 Weather Analytics
      </Link>

      <div style={styles.right}>
        <TemperatureToggle />
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 25px',
    background: 'rgba(255,255,255,0.08)',
    backdropFilter: 'blur(10px)',
  },
  logo: {
    textDecoration: 'none',
    color: 'white',
    fontSize: '20px',
    fontWeight: 'bold',
  },
  right: {
    display: 'flex',
    gap: '10px',
  },
}
