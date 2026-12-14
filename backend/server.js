const express = require('express');
const cors = require('cors');
const { sequelize } = require('./modeli');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use((req, res) => {
  res.status(404).json({ greska: 'Tražena ruta ne postoji' });
});

app.use((greska, req, res, next) => {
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
