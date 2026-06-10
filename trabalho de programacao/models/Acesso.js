const { DataTypes } = require('sequelize');
const db = require('../config/database');
const TipoIngresso = require('./TipoIngresso');

const Acesso = db.define('Acesso', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nome_usuario: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  data_hora_entrada: { 
    type: DataTypes.DATE, 
    allowNull: false 
  },
  data_hora_saida: { 
    type: DataTypes.DATE,
    allowNull: true 
  },
  valor_total: { 
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00 
  },
  tipo_ingresso_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'tipos_ingresso',
      key: 'id'
    }
  }
}, { 
  tableName: 'acessos', 
  timestamps: false 
});

Acesso.belongsTo(TipoIngresso, { foreignKey: 'tipo_ingresso_id', as: 'tipo' });

module.exports = Acesso;