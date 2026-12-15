const { Publikacija, TipPublikacije, Korisnik } = require('../modeli');

const osnovneVeze = [
  { model: TipPublikacije, as: 'tip', attributes: ['id', 'naziv'] },
  { model: Korisnik, as: 'istrazivac', attributes: ['id', 'ime', 'zvanje'] }
];

// DOI se čuva bez adrese sajta i malim slovima, npr. 10.1000/xyz123
function srediDoi(doi) {
  if (!doi) {
    return null;
  }
  const sredjen = doi.trim().toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, '');
  return sredjen || null;
}

function procitajUnos(telo) {
  return {
    naslov: telo.naslov,
    autori: telo.autori,
    godina: Number(telo.godina),
    casopis: telo.casopis,
    doi: srediDoi(telo.doi),
    tipId: telo.tipId
  };
}

// Vraća tekst greške, ili null ako su podaci ispravni.
async function proveriUnos(podaci) {
  if (!podaci.naslov || !podaci.autori || !podaci.godina || !podaci.tipId) {
    return 'Naslov, autori, godina i tip su obavezni';
  }

  const ovaGodina = new Date().getFullYear();
  if (!Number.isInteger(podaci.godina) || podaci.godina < 1900 || podaci.godina > ovaGodina) {
    return 'Godina mora biti između 1900 i ' + ovaGodina;
  }

  const tip = await TipPublikacije.findByPk(podaci.tipId);
  if (!tip) {
    return 'Izabrani tip publikacije ne postoji';
  }

  if (podaci.doi && !/^10\.\d{4,9}\/\S+$/.test(podaci.doi)) {
    return 'DOI nije u ispravnom obliku (primer: 10.1000/xyz123)';
  }

  return null;
}

async function vratiSve(req, res) {
  const uslov = {};

  if (req.query.istrazivacId) {
    uslov.istrazivacId = req.query.istrazivacId;
  }

  const publikacije = await Publikacija.findAll({
    where: uslov,
    include: osnovneVeze,
    order: [
      ['godina', 'DESC'],
      ['id', 'DESC']
    ]
  });

  res.json(publikacije);
}

async function vratiJednu(req, res) {
  const publikacija = await Publikacija.findByPk(req.params.id, { include: osnovneVeze });

  if (!publikacija) {
    return res.status(404).json({ greska: 'Publikacija ne postoji' });
  }

  res.json(publikacija);
}

async function dodaj(req, res) {
  const podaci = procitajUnos(req.body);

  const greska = await proveriUnos(podaci);
  if (greska) {
    return res.status(400).json({ greska });
  }

  const publikacija = await Publikacija.create({ ...podaci, istrazivacId: req.korisnik.id });

  res.status(201).json(publikacija);
}

async function izmeni(req, res) {
  const publikacija = await Publikacija.findByPk(req.params.id);

  if (!publikacija) {
    return res.status(404).json({ greska: 'Publikacija ne postoji' });
  }

  if (publikacija.istrazivacId !== req.korisnik.id) {
    return res.status(403).json({ greska: 'Možete da menjate samo svoje publikacije' });
  }

  const podaci = procitajUnos(req.body);

  const greska = await proveriUnos(podaci);
  if (greska) {
    return res.status(400).json({ greska });
  }

  await publikacija.update(podaci);

  res.json(publikacija);
}

async function obrisi(req, res) {
  const publikacija = await Publikacija.findByPk(req.params.id);

  if (!publikacija) {
    return res.status(404).json({ greska: 'Publikacija ne postoji' });
  }

  if (publikacija.istrazivacId !== req.korisnik.id) {
    return res.status(403).json({ greska: 'Možete da brišete samo svoje publikacije' });
  }

  await publikacija.destroy();
  res.json({ poruka: 'Publikacija je obrisana' });
}

module.exports = { vratiSve, vratiJednu, dodaj, izmeni, obrisi };
