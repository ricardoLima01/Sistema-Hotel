import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Layout.module.css'

const Layout = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className={styles.layout}>
      <nav className={styles.navbar}>
        <div className={styles.navbarContent}>
          <h1 className={styles.logo}>🏨 Hotel Management</h1>
          <div className={styles.navLinks}>
            <Link to="/" className={styles.navLink}>Dashboard</Link>
            <Link to="/clientes" className={styles.navLink}>Clientes</Link>
            <Link to="/quartos" className={styles.navLink}>Quartos</Link>
            <Link to="/reservas" className={styles.navLink}>Reservas</Link>
          </div>
          <div className={styles.userSection}>
            <span className={styles.userName}>{user?.nome}</span>
            <button onClick={handleLogout} className={styles.logoutBtn}>
              Sair
            </button>
          </div>
        </div>
      </nav>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout

