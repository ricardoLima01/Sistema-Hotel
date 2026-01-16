import { useState, useEffect } from 'react'
import api from '../services/api'
import styles from './Reservas.module.css'

const Reservas = () => {
  const [reservas, setReservas] = useState([])
  const [clientes, setClientes] = useState([])
  const [quartos, setQuartos] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingReserva, setEditingReserva] = useState(null)
  const [formData, setFormData] = useState({
    clienteId: '',
    quartoId: '',
    dataEntrada: '',
    dataSaida: '',
    status: 'Confirmada',
    observacoes: ''
  })
  const [error, setError] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [reservasRes, clientesRes, quartosRes] = await Promise.all([
        api.get('/reservas'),
        api.get('/clientes'),
        api.get('/quartos')
      ])
      setReservas(reservasRes.data)
      setClientes(clientesRes.data)
      setQuartos(quartosRes.data)
    } catch (error) {
      setError('Erro ao carregar dados')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      if (editingReserva) {
        await api.put(`/reservas/${editingReserva.id}`, formData)
      } else {
        await api.post('/reservas', formData)
      }
      setShowModal(false)
      resetForm()
      fetchData()
    } catch (error) {
      setError(error.response?.data?.message || 'Erro ao salvar reserva')
    }
  }

  const handleEdit = (reserva) => {
    setEditingReserva(reserva)
    setFormData({
      clienteId: reserva.clienteId.toString(),
      quartoId: reserva.quartoId.toString(),
      dataEntrada: reserva.dataEntrada.split('T')[0],
      dataSaida: reserva.dataSaida.split('T')[0],
      status: reserva.status,
      observacoes: reserva.observacoes || ''
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir esta reserva?')) {
      return
    }

    try {
      await api.delete(`/reservas/${id}`)
      fetchData()
    } catch (error) {
      setError(error.response?.data?.message || 'Erro ao excluir reserva')
    }
  }

  const resetForm = () => {
    setFormData({
      clienteId: '',
      quartoId: '',
      dataEntrada: '',
      dataSaida: '',
      status: 'Confirmada',
      observacoes: ''
    })
    setEditingReserva(null)
    setError('')
  }

  const formatDate = (dateString) => {
    // Corrigir problema de timezone - pegar apenas a parte da data
    const [datePart] = dateString.split('T')
    const [year, month, day] = datePart.split('-')
    return `${day}/${month}/${year}`
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  if (loading) {
    return <div className={styles.loading}>Carregando...</div>
  }

  return (
    <div className={styles.reservas}>
      <div className={styles.header}>
        <h1>Reservas</h1>
        <button
          onClick={() => {
            resetForm()
            setShowModal(true)
          }}
          className={styles.addBtn}
        >
          + Nova Reserva
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Quarto</th>
              <th>Entrada</th>
              <th>Saída</th>
              <th>Valor Total</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {reservas.length === 0 ? (
              <tr>
                <td colSpan="7" className={styles.empty}>
                  Nenhuma reserva cadastrada
                </td>
              </tr>
            ) : (
              reservas.map((reserva) => (
                <tr key={reserva.id}>
                  <td>{reserva.cliente?.nome || 'N/A'}</td>
                  <td>Quarto {reserva.quarto?.numero || 'N/A'}</td>
                  <td>{formatDate(reserva.dataEntrada)}</td>
                  <td>{formatDate(reserva.dataSaida)}</td>
                  <td>{formatCurrency(reserva.valorTotal)}</td>
                  <td>
                    <span
                      className={
                        reserva.status === 'Confirmada'
                          ? styles.confirmada
                          : reserva.status === 'Concluída'
                          ? styles.concluida
                          : styles.cancelada
                      }
                    >
                      {reserva.status}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleEdit(reserva)}
                      className={styles.editBtn}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(reserva.id)}
                      className={styles.deleteBtn}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2>{editingReserva ? 'Editar Reserva' : 'Nova Reserva'}</h2>
            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label>Cliente *</label>
                {editingReserva ? (
                  <input
                    type="text"
                    value={`${editingReserva.cliente?.nome} - ${editingReserva.cliente?.cpf}`}
                    disabled
                    style={{ backgroundColor: '#e9ecef', cursor: 'not-allowed' }}
                  />
                ) : (
                  <select
                    value={formData.clienteId}
                    onChange={(e) =>
                      setFormData({ ...formData, clienteId: e.target.value })
                    }
                    required
                  >
                    <option value="">Selecione um cliente</option>
                    {clientes.map((cliente) => (
                      <option key={cliente.id} value={cliente.id}>
                        {cliente.nome} - {cliente.cpf}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <div className={styles.formGroup}>
                <label>Quarto *</label>
                <select
                  value={formData.quartoId}
                  onChange={(e) =>
                    setFormData({ ...formData, quartoId: e.target.value })
                  }
                  required
                >
                  <option value="">Selecione um quarto</option>
                  {quartos
                    .filter((q) => q.disponivel || (editingReserva && q.id === editingReserva.quartoId))
                    .map((quarto) => (
                      <option key={quarto.id} value={quarto.id}>
                        Quarto {quarto.numero} - {quarto.tipo} - R${' '}
                        {parseFloat(quarto.valorDiaria).toFixed(2)}
                      </option>
                    ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Data de Entrada *</label>
                <input
                  type="date"
                  value={formData.dataEntrada}
                  onChange={(e) =>
                    setFormData({ ...formData, dataEntrada: e.target.value })
                  }
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Data de Saída *</label>
                <input
                  type="date"
                  value={formData.dataSaida}
                  onChange={(e) =>
                    setFormData({ ...formData, dataSaida: e.target.value })
                  }
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Status *</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  required
                >
                  <option value="Confirmada">Confirmada</option>
                  <option value="Cancelada">Cancelada</option>
                  <option value="Concluída">Concluída</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Observações</label>
                <textarea
                  value={formData.observacoes}
                  onChange={(e) =>
                    setFormData({ ...formData, observacoes: e.target.value })
                  }
                  rows="3"
                />
              </div>
              <div className={styles.modalActions}>
                <button type="submit" className={styles.saveBtn}>
                  Salvar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    resetForm()
                  }}
                  className={styles.cancelBtn}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Reservas

