const { TipPublikacije } = require('../modeli');

async function vratiSve(req, res) {
  const tipovi = await TipPublikacije.findAll({ order: [['id', 'ASC']] });
  res.json(tipovi);
}

module.exports = { vratiSve };
