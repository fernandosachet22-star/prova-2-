const { DataTypes } = require('sequelize');
const db = require('../config/database');

const TipoIngresso = db.define('TipoIngresso', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nome: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  valor_base: { 
    type: DataTypes.DECIMAL(10, 2), 
    allowNull: false 
  },
  tempo_maximo: { 
    type: DataTypes.INTEGER,
    allowNull: false 
  }
}, { 
  tableName: 'tipos_ingresso', 
  timestamps: false 
});

module.exports = TipoIngresso;