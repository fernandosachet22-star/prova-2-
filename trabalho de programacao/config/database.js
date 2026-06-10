const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('piscina', 'postgres', '123456', {
  host: 'localhost',
  dialect: 'postgres',
  port: 5433, 
  logging: false
});

module.exports = sequelize;