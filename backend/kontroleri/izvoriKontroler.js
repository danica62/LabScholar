const { Izvor } = require('../modeli');

async function vratiSve(req, res) {
  const izvori = await Izvor.findAll({ order: [['id', 'ASC']] });
  res.json(izvori);
}

async function izmeni(req, res) {
  const { aktivan } = req.body;

  if (typeof aktivan !== 'boolean') {
    return res.status(400).json({ greska: 'Polje aktivan mora biti true ili false' });
  }

  const izvor = await Izvor.findByPk(req.params.id);
  if (!izvor) {
    return res.status(404).json({ greska: 'Izvor ne postoji' });
  }

  await izvor.update({ aktivan });
  res.json(izvor);
}

module.exports = { vratiSve, izmeni };
