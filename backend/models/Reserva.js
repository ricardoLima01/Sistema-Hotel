const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Reserva = sequelize.define('Reserva', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  clienteId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'clientes',
      key: 'id'
    }
  },
  quartoId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'quartos',
      key: 'id'
    }
  },
  dataEntrada: {
    type: DataTypes.DATE,
    allowNull: false
  },
  dataSaida: {
    type: DataTypes.DATE,
    allowNull: false
  },
  valorTotal: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('Confirmada', 'Cancelada', 'Concluída'),
    allowNull: false,
    defaultValue: 'Confirmada'
  },
  observacoes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'reservas'
});

module.exports = Reserva;

