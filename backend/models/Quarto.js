const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Quarto = sequelize.define('Quarto', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  numero: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true
  },
  tipo: {
    type: DataTypes.ENUM('Simples', 'Duplo', 'Suíte', 'Luxo'),
    allowNull: false
  },
  capacidade: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1
  },
  valorDiaria: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  disponivel: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
  descricao: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'quartos'
});

module.exports = Quarto;

