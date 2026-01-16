import { useState, useEffect } from 'react'
import api from '../services/api'
import styles from './Quartos.module.css'

const Quartos = () => {
  const [quartos, setQuartos] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingQuarto, setEditingQuarto] = useState(null)
  const [formData, setFormData] = useState({
    numero: '',
    tipo: 'Simples',
    capacidade: 1,
    valorDiaria: '',
    disponivel: true,
    descricao: ''
  })
  const [error, setError] = useState('')

  useEffect(() => {
    fetchQuartos()
  }, [])

  const fetchQuartos = async () => {
    try {
      const response = await api.get('/quartos')
      setQuartos(response.data)
    } catch (error) {
      setError('Erro ao carregar quartos')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const data = {
        ...formData,
        numero: parseInt(formData.numero),
        valorDiaria: parseFloat(formData.valorDiaria),
        capacidade: parseInt(formData.capacidade)
      }

      // Remover o campo disponivel ao criar novo quarto
      if (!editingQuarto) {
        delete data.disponivel
      }

      if (editingQuarto) {
        await api.put(`/quartos/${editingQuarto.id}`, data)
      } else {
        await api.post('/quartos', data)
      }
      setShowModal(false)
      resetForm()
      fetchQuartos()
    } catch (error) {
      setError(error.response?.data?.message || 'Erro ao salvar quarto')
    }
  }

  const handleEdit = (quarto) => {
    setEditingQuarto(quarto)
    setFormData({
      numero: quarto.numero.toString(),
      tipo: quarto.tipo,
      capacidade: quarto.capacidade,
      valorDiaria: quarto.valorDiaria.toString(),
      disponivel: quarto.disponivel,
      descricao: quarto.descricao || ''
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este quarto?')) {
      return
    }

    try {
      await api.delete(`/quartos/${id}`)
      fetchQuartos()
    } catch (error) {
      setError(error.response?.data?.message || 'Erro ao excluir quarto')
    }
  }

  const resetForm = () => {
    setFormData({
      numero: '',
      tipo: 'Simples',
      capacidade: 1,
      valorDiaria: '',
      disponivel: true,
      descricao: ''
    })
    setEditingQuarto(null)
    setError('')
  }

  if (loading) {
    return <div className={styles.loading}>Carregando...</div>
  }

  return (
    <div className={styles.quartos}>
      <div className={styles.header}>
        <h1>Quartos</h1>
        <button
          onClick={() => {
            resetForm()
            setShowModal(true)
          }}
          className={styles.addBtn}
        >
          + Novo Quarto
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Número</th>
              <th>Tipo</th>
              <th>Capacidade</th>
              <th>Valor Diária</th>
              <th>Disponível</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {quartos.length === 0 ? (
              <tr>
                <td colSpan="6" className={styles.empty}>
                  Nenhum quarto cadastrado
                </td>
              </tr>
            ) : (
              quartos.map((quarto) => (
                <tr key={quarto.id}>
                  <td>{quarto.numero}</td>
                  <td>{quarto.tipo}</td>
                  <td>{quarto.capacidade}</td>
                  <td>R$ {parseFloat(quarto.valorDiaria).toFixed(2)}</td>
                  <td>
                    <span
                      className={
                        quarto.disponivel ? styles.available : styles.unavailable
                      }
                    >
                      {quarto.disponivel ? 'Sim' : 'Não'}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleEdit(quarto)}
                      className={styles.editBtn}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(quarto.id)}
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
            <h2>{editingQuarto ? 'Editar Quarto' : 'Novo Quarto'}</h2>
            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label>Número *</label>
                <input
                  type="number"
                  value={formData.numero}
                  onChange={(e) =>
                    setFormData({ ...formData, numero: e.target.value })
                  }
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Tipo *</label>
                <select
                  value={formData.tipo}
                  onChange={(e) =>
                    setFormData({ ...formData, tipo: e.target.value })
                  }
                  required
                >
                  <option value="Simples">Simples</option>
                  <option value="Duplo">Duplo</option>
                  <option value="Suíte">Suíte</option>
                  <option value="Luxo">Luxo</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Capacidade *</label>
                <input
                  type="number"
                  min="1"
                  value={formData.capacidade}
                  onChange={(e) =>
                    setFormData({ ...formData, capacidade: e.target.value })
                  }
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Valor Diária (R$) *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.valorDiaria}
                  onChange={(e) =>
                    setFormData({ ...formData, valorDiaria: e.target.value })
                  }
                  required
                />
              </div>
              {editingQuarto && (
                <div className={styles.formGroup}>
                  <label>
                    <input
                      type="checkbox"
                      checked={formData.disponivel}
                      onChange={(e) =>
                        setFormData({ ...formData, disponivel: e.target.checked })
                      }
                    />
                    {' '}Disponível
                  </label>
                </div>
              )}
              <div className={styles.formGroup}>
                <label>Descrição</label>
                <textarea
                  value={formData.descricao}
                  onChange={(e) =>
                    setFormData({ ...formData, descricao: e.target.value })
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

export default Quartos

