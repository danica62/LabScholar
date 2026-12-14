const { Sequelize } = require('sequelize');
const podesavanja = require('../baza/konfiguracija').development;

const sequelize = new Sequelize(podesavanja.database, podesavanja.username, podesavanja.password, {
  host: podesavanja.host,
  port: podesavanja.port,
  dialect: podesavanja.dialect,
  logging: false
});

module.exports = { sequelize };
