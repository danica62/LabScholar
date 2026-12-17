const { Korisnik, Publikacija } = require('../modeli');

const ULOGE = ['admin', 'rukovodilac', 'istrazivac'];
const javnaPolja = ['id', 'ime', 'email', 'uloga', 'zvanje'];

async function vratiSve(req, res) {
  const korisnici = await Korisnik.findAll({ attributes: javnaPolja, order: [['ime', 'ASC']] });
  res.json(korisnici);
}

async function promeniUlogu(req, res) {
  const { uloga } = req.body;

  if (!ULOGE.includes(uloga)) {
    return res.status(400).json({ greska: 'Uloga mora biti admin, rukovodilac ili istrazivac' });
  }

  const korisnik = await Korisnik.findByPk(req.params.id, { attributes: javnaPolja });
  if (!korisnik) {
    return res.status(404).json({ greska: 'Korisnik ne postoji' });
  }

  if (korisnik.id === req.korisnik.id) {
    return res.status(400).json({ greska: 'Ne možete da promenite sopstvenu ulogu' });
  }

  // administrator nema profil istraživača, pa korisnik sa publikacijama ne može da postane administrator
  if (uloga === 'admin') {
    const brojPublikacija = await Publikacija.count({ where: { istrazivacId: korisnik.id } });
    if (brojPublikacija > 0) {
      return res.status(400).json({ greska: 'Korisnik koji ima publikacije ne može da postane administrator' });
    }
  }

  await korisnik.update({ uloga });
  res.json(korisnik);
}

module.exports = { vratiSve, promeniUlogu };
