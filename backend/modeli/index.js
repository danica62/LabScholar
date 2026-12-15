const { Sequelize, DataTypes } = require('sequelize');
const podesavanja = require('../baza/konfiguracija').development;

const sequelize = new Sequelize(podesavanja.database, podesavanja.username, podesavanja.password, {
  host: podesavanja.host,
  port: podesavanja.port,
  dialect: podesavanja.dialect,
  logging: false
});

const Korisnik = require('./korisnik')(sequelize, DataTypes);
const TipPublikacije = require('./tipPublikacije')(sequelize, DataTypes);
const Publikacija = require('./publikacija')(sequelize, DataTypes);

Korisnik.hasMany(Publikacija, { as: 'publikacije', foreignKey: 'istrazivacId' });
Publikacija.belongsTo(Korisnik, { as: 'istrazivac', foreignKey: 'istrazivacId' });

TipPublikacije.hasMany(Publikacija, { as: 'publikacije', foreignKey: 'tipId' });
Publikacija.belongsTo(TipPublikacije, { as: 'tip', foreignKey: 'tipId' });

module.exports = {
  sequelize,
  Korisnik,
  TipPublikacije,
  Publikacija
};
