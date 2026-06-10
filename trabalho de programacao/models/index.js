const db = require('../config/database');
const TipoIngresso = require('./TipoIngresso');
const Acesso = require('./Acesso');


TipoIngresso.hasMany(Acesso, { foreignKey: 'tipo_ingresso_id', as: 'acessos' });

Acesso.belongsTo(TipoIngresso, { foreignKey: 'tipo_ingresso_id', as: 'tipo_ingresso' });

db.sync({ alter: true }).then(() => {
    console.log("✅ Tabelas sincronizadas!");
}).catch(err => {
    console.error("❌ Erro ao sincronizar:", err);
});

module.exports = { TipoIngresso, Acesso };