const sequelize = require('../config/database');
const User = require('./User');
const Cliente = require('./Cliente');
const Quarto = require('./Quarto');
const Reserva = require('./Reserva');

// Definir relacionamentos
Cliente.hasMany(Reserva, { foreignKey: 'clienteId', as: 'reservas' });
Reserva.belongsTo(Cliente, { foreignKey: 'clienteId', as: 'cliente' });

Quarto.hasMany(Reserva, { foreignKey: 'quartoId', as: 'reservas' });
Reserva.belongsTo(Quarto, { foreignKey: 'quartoId', as: 'quarto' });

module.exports = {
  sequelize,
  User,
  Cliente,
  Quarto,
  Reserva
};

