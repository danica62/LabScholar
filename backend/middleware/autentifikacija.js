const jwt = require('jsonwebtoken');

const TAJNA = process.env.JWT_SECRET || 'labscholar_tajna';

function prijavljen(req, res, next) {
  const zaglavlje = req.headers.authorization || '';
  const token = zaglavlje.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ greska: 'Morate biti prijavljeni' });
  }

  try {
    req.korisnik = jwt.verify(token, TAJNA);
    next();
  } catch (greska) {
    res.status(401).json({ greska: 'Prijava je istekla ili nije ispravna' });
  }
}

function dozvoli(...uloge) {
  return (req, res, next) => {
    if (!uloge.includes(req.korisnik.uloga)) {
      return res.status(403).json({ greska: 'Nemate pravo na ovu akciju' });
    }
    next();
  };
}

module.exports = { prijavljen, dozvoli, TAJNA };
