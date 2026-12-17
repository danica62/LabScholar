const { TipPublikacije, Publikacija } = require('../modeli');

async function vratiSve(req, res) {
  const tipovi = await TipPublikacije.findAll({ order: [['id', 'ASC']] });
  res.json(tipovi);
}

async function dodaj(req, res) {
  const { naziv } = req.body;

  if (!naziv) {
    return res.status(400).json({ greska: 'Naziv tipa je obavezan' });
  }

  if (naziv.length > 255) {
    return res.status(400).json({ greska: 'Naziv tipa može imati najviše 255 znakova' });
  }

  const postojeci = await TipPublikacije.findOne({ where: { naziv } });
  if (postojeci) {
    return res.status(409).json({ greska: 'Tip sa ovim nazivom već postoji' });
  }

  const tip = await TipPublikacije.create({ naziv });
  res.status(201).json(tip);
}

async function obrisi(req, res) {
  const tip = await TipPublikacije.findByPk(req.params.id);
  if (!tip) {
    return res.status(404).json({ greska: 'Tip publikacije ne postoji' });
  }

  const brojPublikacija = await Publikacija.count({ where: { tipId: tip.id } });
  if (brojPublikacija > 0) {
    return res.status(400).json({ greska: 'Tip ne može da se obriše jer postoje publikacije tog tipa' });
  }

  await tip.destroy();
  res.json({ poruka: 'Tip publikacije je obrisan' });
}

module.exports = { vratiSve, dodaj, obrisi };
