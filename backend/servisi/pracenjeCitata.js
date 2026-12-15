const { Izvor, Citiranost } = require('../modeli');
const izvoriCitata = require('./izvoriCitata');

async function sacuvajCitiranost(publikacijaId, izvorId, brojCitata) {
  const postojeca = await Citiranost.findOne({ where: { publikacijaId, izvorId } });

  if (postojeca) {
    await postojeca.update({ brojCitata, datumProvere: new Date() });
  } else {
    await Citiranost.create({ publikacijaId, izvorId, brojCitata, datumProvere: new Date() });
  }
}

// Proverava jednu publikaciju u svim aktivnim izvorima.
// Vraća broj izvora u kojima je publikacija pronađena.
async function proveriPublikaciju(publikacija) {
  if (!publikacija.doi) {
    return 0;
  }

  const izvori = await Izvor.findAll({ where: { aktivan: true } });
  let brojIzvora = 0;

  for (const izvor of izvori) {
    try {
      const brojCitata = await izvoriCitata[izvor.sifra](publikacija.doi);

      if (brojCitata !== null) {
        brojIzvora++;
        await sacuvajCitiranost(publikacija.id, izvor.id, brojCitata);
      }
    } catch (greska) {
      console.log('Izvor ' + izvor.naziv + ' nije odgovorio za ' + publikacija.doi + ': ' + greska.message);
    }
  }

  // izvori se preklapaju, pa se kao broj citata publikacije uzima najveća vrednost, a ne zbir
  const najviseCitata = await Citiranost.max('brojCitata', { where: { publikacijaId: publikacija.id } });
  await publikacija.update({ brojCitata: najviseCitata || 0, poslednjaProvera: new Date() });

  return brojIzvora;
}

module.exports = { proveriPublikaciju };
