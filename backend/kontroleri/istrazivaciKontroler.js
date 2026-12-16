const { Korisnik, Publikacija, TipPublikacije } = require('../modeli');
const { saberi, hIndeks, i10Indeks } = require('../servisi/statistika');

// profil imaju korisnici koji mogu da unose publikacije
const ULOGE_ISTRAZIVACA = ['istrazivac', 'rukovodilac'];

async function vratiSve(req, res) {
  const korisnici = await Korisnik.findAll({
    where: { uloga: ULOGE_ISTRAZIVACA },
    attributes: ['id', 'ime', 'email', 'zvanje'],
    include: [{ model: Publikacija, as: 'publikacije', attributes: ['brojCitata'] }]
  });

  const istrazivaci = korisnici.map((korisnik) => {
    const citati = korisnik.publikacije.map((p) => p.brojCitata);

    return {
      id: korisnik.id,
      ime: korisnik.ime,
      email: korisnik.email,
      zvanje: korisnik.zvanje,
      brojPublikacija: citati.length,
      brojCitata: saberi(citati),
      hIndeks: hIndeks(citati)
    };
  });

  istrazivaci.sort((a, b) => b.brojCitata - a.brojCitata);

  res.json(istrazivaci);
}

async function vratiProfil(req, res) {
  const istrazivac = await Korisnik.findOne({
    where: { id: req.params.id, uloga: ULOGE_ISTRAZIVACA },
    attributes: ['id', 'ime', 'email', 'zvanje']
  });

  if (!istrazivac) {
    return res.status(404).json({ greska: 'Istraživač ne postoji' });
  }

  const publikacije = await Publikacija.findAll({
    where: { istrazivacId: istrazivac.id },
    include: [{ model: TipPublikacije, as: 'tip', attributes: ['id', 'naziv'] }],
    order: [['brojCitata', 'DESC']]
  });

  const citati = publikacije.map((p) => p.brojCitata);

  res.json({
    istrazivac,
    brojCitata: saberi(citati),
    hIndeks: hIndeks(citati),
    i10Indeks: i10Indeks(citati),
    publikacije
  });
}

module.exports = { vratiSve, vratiProfil };
