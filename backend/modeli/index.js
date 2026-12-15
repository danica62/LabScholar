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
const Izvor = require('./izvor')(sequelize, DataTypes);
const Citiranost = require('./citiranost')(sequelize, DataTypes);

Korisnik.hasMany(Publikacija, { as: 'publikacije', foreignKey: 'istrazivacId' });
Publikacija.belongsTo(Korisnik, { as: 'istrazivac', foreignKey: 'istrazivacId' });

TipPublikacije.hasMany(Publikacija, { as: 'publikacije', foreignKey: 'tipId' });
Publikacija.belongsTo(TipPublikacije, { as: 'tip', foreignKey: 'tipId' });

Publikacija.hasMany(Citiranost, { as: 'citiranost', foreignKey: 'publikacijaId' });
Citiranost.belongsTo(Publikacija, { as: 'publikacija', foreignKey: 'publikacijaId' });

Izvor.hasMany(Citiranost, { as: 'citiranost', foreignKey: 'izvorId' });
Citiranost.belongsTo(Izvor, { as: 'izvor', foreignKey: 'izvorId' });

module.exports = {
  sequelize,
  Korisnik,
  TipPublikacije,
  Publikacija,
  Izvor,
  Citiranost
};
