const express = require('express');
const cors = require('cors');
const { sequelize } = require('./modeli');

const authRute = require('./rute/authRute');
const korisniciRute = require('./rute/korisniciRute');
const tipoviRute = require('./rute/tipoviRute');
const izvoriRute = require('./rute/izvoriRute');
const publikacijeRute = require('./rute/publikacijeRute');
const istrazivaciRute = require('./rute/istrazivaciRute');
const izvestajiRute = require('./rute/izvestajiRute');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  req.body = req.body || {};
  next();
});

app.use('/api/auth', authRute);
app.use('/api/korisnici', korisniciRute);
app.use('/api/tipovi-publikacija', tipoviRute);
app.use('/api/izvori', izvoriRute);
app.use('/api/publikacije', publikacijeRute);
app.use('/api/istrazivaci', istrazivaciRute);
app.use('/api/izvestaji', izvestajiRute);

app.use((req, res) => {
  res.status(404).json({ greska: 'Tražena ruta ne postoji' });
});

app.use((greska, req, res, next) => {
  if (greska.status === 400) {
    return res.status(400).json({ greska: 'Poslati podaci nisu ispravni' });
  }
  console.log(greska);
  res.status(500).json({ greska: 'Došlo je do greške na serveru' });
});

async function pokreni() {
  try {
    await sequelize.authenticate();
    app.listen(PORT, () => {
      console.log('LabScholar API radi na portu ' + PORT);
    });
  } catch (greska) {
    console.log('Povezivanje sa bazom nije uspelo: ' + greska.message);
  }
}

pokreni();
