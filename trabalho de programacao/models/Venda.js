const { DataTypes } = require('sequelize');
const db = require('../config/database');

const Venda = db.define('Venda', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nome_cliente: { type: DataTypes.STRING, allowNull: false },
  tipo_ingresso: { type: DataTypes.STRING, allowNull: false },
  valor_pago: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
}, { tableName: 'vendas', timestamps: true });

module.exports = Venda;