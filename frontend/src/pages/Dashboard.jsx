import { useEffect, useState } from 'react'
import api from '../services/api'
import styles from './Dashboard.module.css'

const Dashboard = () => {
  const [stats, setStats] = useState({
    clientes: 0,
    quartos: 0,
    reservas: 0,
    quartosDisponiveis: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [clientesRes, quartosRes, reservasRes] = await Promise.all([
          api.get('/clientes'),
          api.get('/quartos'),
          api.get('/reservas')
        ])

        const quartosDisponiveis = quartosRes.data.filter(q => q.disponivel).length

        setStats({
          clientes: clientesRes.data.length,
          quartos: quartosRes.data.length,
          reservas: reservasRes.data.length,
          quartosDisponiveis
        })
      } catch (error) {
        console.error('Erro ao carregar estatísticas:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) {
    return <div className={styles.loading}>Carregando...</div>
  }

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}>Dashboard</h1>
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>👥</div>
          <div className={styles.statInfo}>
            <h3>Clientes</h3>
            <p className={styles.statNumber}>{stats.clientes}</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>🛏️</div>
          <div className={styles.statInfo}>
            <h3>Quartos</h3>
            <p className={styles.statNumber}>{stats.quartos}</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>📅</div>
          <div className={styles.statInfo}>
            <h3>Reservas</h3>
            <p className={styles.statNumber}>{stats.reservas}</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>✅</div>
          <div className={styles.statInfo}>
            <h3>Quartos Disponíveis</h3>
            <p className={styles.statNumber}>{stats.quartosDisponiveis}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

