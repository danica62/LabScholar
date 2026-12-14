const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Korisnik } = require('../modeli');
const { TAJNA } = require('../middleware/autentifikacija');

function bezLozinke(korisnik) {
  return {
    id: korisnik.id,
    ime: korisnik.ime,
    email: korisnik.email,
    uloga: korisnik.uloga,
    zvanje: korisnik.zvanje
  };
}

async function registracija(req, res) {
  const { ime, email, lozinka, zvanje } = req.body;

  if (!ime || !email || !lozinka) {
    return res.status(400).json({ greska: 'Ime, email i lozinka su obavezni' });
  }

  if (ime.length > 255 || email.length > 255 || (zvanje && zvanje.length > 255)) {
    return res.status(400).json({ greska: 'Ime, email i zvanje mogu imati najviše 255 znakova' });
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ greska: 'Email adresa nije ispravna' });
  }

  if (lozinka.length < 6) {
    return res.status(400).json({ greska: 'Lozinka mora imati bar 6 karaktera' });
  }

  const zauzet = await Korisnik.findOne({ where: { email } });
  if (zauzet) {
    return res.status(409).json({ greska: 'Nalog sa ovom email adresom već postoji' });
  }

  const korisnik = await Korisnik.create({
    ime,
    email,
    zvanje,
    lozinka: await bcrypt.hash(lozinka, 10),
    uloga: 'istrazivac'
  });

  res.status(201).json({ poruka: 'Nalog je napravljen', korisnik: bezLozinke(korisnik) });
}

async function prijava(req, res) {
  const { email, lozinka } = req.body;

  if (!email || !lozinka) {
    return res.status(400).json({ greska: 'Unesite email i lozinku' });
  }

  const korisnik = await Korisnik.findOne({ where: { email } });
  const lozinkaJeTacna = korisnik && (await bcrypt.compare(lozinka, korisnik.lozinka));

  if (!lozinkaJeTacna) {
    return res.status(401).json({ greska: 'Email ili lozinka nisu tačni' });
  }

  const token = jwt.sign({ id: korisnik.id, uloga: korisnik.uloga }, TAJNA, { expiresIn: '8h' });

  res.json({ token, korisnik: bezLozinke(korisnik) });
}

function odjava(req, res) {
  res.json({ poruka: 'Odjavljeni ste' });
}

module.exports = { registracija, prijava, odjava };
