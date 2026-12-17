const { Publikacija, TipPublikacije, Korisnik, Citiranost, Izvor } = require('../modeli');
const { proveriPublikaciju } = require('../servisi/pracenjeCitata');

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

// Tekst se čuva bez razmaka na početku i kraju, pa unos od samih razmaka važi kao prazan.
function srediTekst(tekst) {
  return typeof tekst === 'string' ? tekst.trim() : tekst;
}

function procitajUnos(telo) {
  return {
    naslov: srediTekst(telo.naslov),
    autori: srediTekst(telo.autori),
    godina: Number(telo.godina),
    casopis: srediTekst(telo.casopis),
    doi: srediDoi(telo.doi),
    tipId: telo.tipId
  };
}

// Vraća tekst greške, ili null ako su podaci ispravni.
async function proveriUnos(podaci, idPublikacije) {
  if (!podaci.naslov || !podaci.autori || !podaci.godina || !podaci.tipId) {
    return 'Naslov, autori, godina i tip su obavezni';
  }

  // kolone naslov, casopis i doi u bazi primaju najviše 255 znakova
  if (podaci.naslov.length > 255 || (podaci.casopis && podaci.casopis.length > 255)) {
    return 'Naslov i naziv časopisa mogu imati najviše 255 znakova';
  }

  const ovaGodina = new Date().getFullYear();
  if (!Number.isInteger(podaci.godina) || podaci.godina < 1900 || podaci.godina > ovaGodina) {
    return 'Godina mora biti između 1900 i ' + ovaGodina;
  }

  const tip = await TipPublikacije.findByPk(podaci.tipId);
  if (!tip) {
    return 'Izabrani tip publikacije ne postoji';
  }

  if (podaci.doi) {
    if (podaci.doi.length > 255 || !/^10\.\d{4,9}\/\S+$/.test(podaci.doi)) {
      return 'DOI nije u ispravnom obliku (primer: 10.1000/xyz123)';
    }

    const saIstimDoi = await Publikacija.findOne({ where: { doi: podaci.doi } });
    if (saIstimDoi && saIstimDoi.id !== idPublikacije) {
      return 'Publikacija sa ovim DOI je već uneta';
    }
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
  const publikacija = await Publikacija.findByPk(req.params.id, {
    include: [
      ...osnovneVeze,
      {
        model: Citiranost,
        as: 'citiranost',
        attributes: ['id', 'brojCitata', 'datumProvere'],
        include: [{ model: Izvor, as: 'izvor', attributes: ['id', 'naziv', 'adresa'] }]
      }
    ],
    order: [[{ model: Citiranost, as: 'citiranost' }, 'izvorId', 'ASC']]
  });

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

  // citiranost nove publikacije se proverava odmah, bez čekanja na automatsku proveru
  await proveriPublikaciju(publikacija);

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

  const greska = await proveriUnos(podaci, publikacija.id);
  if (greska) {
    return res.status(400).json({ greska });
  }

  const doiJePromenjen = podaci.doi !== publikacija.doi;
  await publikacija.update(podaci);

  if (doiJePromenjen) {
    // citati prikupljeni za stari DOI više ne važe
    await Citiranost.destroy({ where: { publikacijaId: publikacija.id } });
    await publikacija.update({ brojCitata: 0, poslednjaProvera: null });
    await proveriPublikaciju(publikacija);
  }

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

async function osveziCitate(req, res) {
  const publikacija = await Publikacija.findByPk(req.params.id);

  if (!publikacija) {
    return res.status(404).json({ greska: 'Publikacija ne postoji' });
  }

  if (publikacija.istrazivacId !== req.korisnik.id) {
    return res.status(403).json({ greska: 'Možete da proveravate samo svoje publikacije' });
  }

  if (!publikacija.doi) {
    return res.status(400).json({ greska: 'Publikacija nema DOI, pa citiranost ne može da se proveri' });
  }

  const brojIzvora = await proveriPublikaciju(publikacija);

  res.json({ brojIzvora, brojCitata: publikacija.brojCitata });
}

module.exports = { vratiSve, vratiJednu, dodaj, izmeni, obrisi, osveziCitate };
