const { Publikacija, TipPublikacije, Korisnik } = require('../modeli');
const { saberi, hIndeks } = require('../servisi/statistika');

const ULOGE_ISTRAZIVACA = ['istrazivac', 'rukovodilac'];

// Javni pregled laboratorije za početnu stranicu.
async function pregled(req, res) {
  const publikacije = await Publikacija.findAll({
    include: [{ model: TipPublikacije, as: 'tip', attributes: ['id', 'naziv'] }],
    order: [['brojCitata', 'DESC']]
  });
  const brojIstrazivaca = await Korisnik.count({ where: { uloga: ULOGE_ISTRAZIVACA } });
  const citati = publikacije.map((p) => p.brojCitata);

  res.json({
    brojIstrazivaca,
    brojPublikacija: publikacije.length,
    brojCitata: saberi(citati),
    hIndeks: hIndeks(citati),
    najcitiranije: publikacije.slice(0, 5)
  });
}

// Izveštaj za rukovodioca i administratora: jedan red za svakog istraživača.
async function poIstrazivacima(req, res) {
  const istrazivaci = await Korisnik.findAll({
    where: { uloga: ULOGE_ISTRAZIVACA },
    include: [{ model: Publikacija, as: 'publikacije', attributes: ['brojCitata'] }],
    order: [['ime', 'ASC']]
  });

  const redovi = istrazivaci.map((istrazivac) => {
    const citati = istrazivac.publikacije.map((p) => p.brojCitata);

    return {
      id: istrazivac.id,
      istrazivac: istrazivac.ime,
      zvanje: istrazivac.zvanje,
      publikacije: citati.length,
      citati: saberi(citati),
      hIndeks: hIndeks(citati)
    };
  });

  res.json(redovi);
}

module.exports = { pregled, poIstrazivacima };
