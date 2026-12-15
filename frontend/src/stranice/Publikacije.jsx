import { useState, useEffect } from 'react';
import api, { porukaGreske } from '../api';
import Polje from '../komponente/Polje';
import Izbor from '../komponente/Izbor';
import Dugme from '../komponente/Dugme';
import StavkaPublikacije from '../komponente/StavkaPublikacije';

const redosledi = [
  { vrednost: 'godina', naziv: 'Najnovije' },
  { vrednost: 'citati', naziv: 'Najcitiranije' },
  { vrednost: 'naslov', naziv: 'Po naslovu' }
];

function Publikacije() {
  const [publikacije, setPublikacije] = useState([]);
  const [tipovi, setTipovi] = useState([]);
  const [pretraga, setPretraga] = useState('');
  const [tipId, setTipId] = useState('');
  const [godinaOd, setGodinaOd] = useState('');
  const [godinaDo, setGodinaDo] = useState('');
  const [redosled, setRedosled] = useState('godina');
  const [greska, setGreska] = useState('');

  useEffect(() => {
    async function ucitaj() {
      try {
        const odgovorPublikacije = await api.get('/publikacije');
        const odgovorTipovi = await api.get('/tipovi-publikacija');
        setPublikacije(odgovorPublikacije.data);
        setTipovi(odgovorTipovi.data);
      } catch (greskaZahteva) {
        setGreska(porukaGreske(greskaZahteva));
      }
    }

    ucitaj();
  }, []);

  function ponistiFiltere() {
    setPretraga('');
    setTipId('');
    setGodinaOd('');
    setGodinaDo('');
    setRedosled('godina');
  }

  const trazeno = pretraga.trim().toLowerCase();

  const prikazane = publikacije.filter((p) => {
    const tekst = (p.naslov + ' ' + p.autori).toLowerCase();

    if (trazeno && !tekst.includes(trazeno)) {
      return false;
    }
    if (tipId && p.tipId !== Number(tipId)) {
      return false;
    }
    if (godinaOd && p.godina < Number(godinaOd)) {
      return false;
    }
    if (godinaDo && p.godina > Number(godinaDo)) {
      return false;
    }
    return true;
  });

  // server vraća publikacije od najnovije, pa se za taj redosled ništa ne menja
  if (redosled === 'citati') {
    prikazane.sort((a, b) => b.brojCitata - a.brojCitata);
  }
  if (redosled === 'naslov') {
    prikazane.sort((a, b) => a.naslov.localeCompare(b.naslov, 'sr'));
  }

  return (
    <div>
      <h1>Publikacije</h1>
      <p className="podnaslov">Sve publikacije koje su uneli istraživači laboratorije.</p>

      <div className="okvir filteri">
        <Polje naziv="Pretraga" vrednost={pretraga} naPromenu={setPretraga} primer="naslov ili autor" />
        <Izbor
          naziv="Tip"
          vrednost={tipId}
          naPromenu={setTipId}
          prazno="Svi tipovi"
          opcije={tipovi.map((tip) => ({ vrednost: tip.id, naziv: tip.naziv }))}
        />
        <Polje naziv="Godina od" tip="number" vrednost={godinaOd} naPromenu={setGodinaOd} />
        <Polje naziv="Godina do" tip="number" vrednost={godinaDo} naPromenu={setGodinaDo} />
        <Izbor naziv="Redosled" vrednost={redosled} naPromenu={setRedosled} opcije={redosledi} />
        <Dugme vrsta="sporedno" naKlik={ponistiFiltere}>
          Poništi
        </Dugme>
      </div>

      {greska && <p className="poruka poruka-greska">{greska}</p>}

      <p className="sporedno">Broj publikacija: {prikazane.length}</p>

      <div className="okvir">
        {prikazane.length === 0 && <p>Nijedna publikacija ne odgovara zadatim uslovima.</p>}
        {prikazane.map((publikacija) => (
          <StavkaPublikacije key={publikacija.id} publikacija={publikacija} />
        ))}
      </div>
    </div>
  );
}

export default Publikacije;
