import { useState, useEffect } from 'react';
import api, { porukaGreske } from '../api';
import { naziviUloga } from '../pomocne';
import Dugme from '../komponente/Dugme';
import Polje from '../komponente/Polje';

function Admin({ korisnik }) {
  const [korisnici, setKorisnici] = useState([]);
  const [izvori, setIzvori] = useState([]);
  const [tipovi, setTipovi] = useState([]);
  const [noviTip, setNoviTip] = useState('');
  // deo je naziv dela stranice u kom je greška nastala
  const [greska, setGreska] = useState({ deo: '', tekst: '' });

  async function ucitaj() {
    try {
      const odgovorKorisnici = await api.get('/korisnici');
      const odgovorIzvori = await api.get('/izvori');
      const odgovorTipovi = await api.get('/tipovi-publikacija');
      setKorisnici(odgovorKorisnici.data);
      setIzvori(odgovorIzvori.data);
      setTipovi(odgovorTipovi.data);
    } catch (greskaZahteva) {
      setGreska({ deo: 'stranica', tekst: porukaGreske(greskaZahteva) });
    }
  }

  useEffect(() => {
    ucitaj();
  }, []);

  // Sve izmene rade isto: pošalju zahtev, pa ponovo učitaju podatke ili prikažu grešku u svom delu stranice.
  async function izvrsi(deo, zahtev) {
    setGreska({ deo: '', tekst: '' });

    try {
      await zahtev();
      await ucitaj();
    } catch (greskaZahteva) {
      setGreska({ deo, tekst: porukaGreske(greskaZahteva) });
    }
  }

  // poruka se prikazuje u delu stranice u kom je greška nastala, da se vidi i kada vrh stranice nije na ekranu
  function porukaZa(deo) {
    return greska.deo === deo && <p className="poruka poruka-greska">{greska.tekst}</p>;
  }

  function promeniUlogu(id, uloga) {
    izvrsi('korisnici', () => api.put('/korisnici/' + id, { uloga }));
  }

  function promeniIzvor(izvor) {
    izvrsi('izvori', () => api.put('/izvori/' + izvor.id, { aktivan: !izvor.aktivan }));
  }

  function dodajTip(e) {
    e.preventDefault();

    if (!noviTip.trim()) {
      setGreska({ deo: 'tipovi', tekst: 'Unesite naziv tipa' });
      return;
    }

    izvrsi('tipovi', async () => {
      await api.post('/tipovi-publikacija', { naziv: noviTip.trim() });
      setNoviTip('');
    });
  }

  function obrisiTip(id) {
    izvrsi('tipovi', () => api.delete('/tipovi-publikacija/' + id));
  }

  return (
    <div>
      <h1>Administracija</h1>

      {porukaZa('stranica')}

      <section className="okvir">
        <h2>Korisnici</h2>
        {porukaZa('korisnici')}
        <table className="tabela tabela-sredina">
          <thead>
            <tr>
              <th>Ime</th>
              <th>Email</th>
              <th>Zvanje</th>
              <th>Uloga</th>
            </tr>
          </thead>
          <tbody>
            {korisnici.map((k) => (
              <tr key={k.id}>
                <td>{k.ime}</td>
                <td>{k.email}</td>
                <td>{k.zvanje}</td>
                <td>
                  {k.id === korisnik.id ? (
                    naziviUloga[k.uloga]
                  ) : (
                    <select value={k.uloga} onChange={(e) => promeniUlogu(k.id, e.target.value)}>
                      {Object.keys(naziviUloga).map((uloga) => (
                        <option key={uloga} value={uloga}>
                          {naziviUloga[uloga]}
                        </option>
                      ))}
                    </select>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="dve-kolone">
        <section className="okvir">
          <h2>Izvori citata</h2>
          <p className="sporedno">Citiranost publikacija se preuzima samo iz uključenih izvora.</p>
          {porukaZa('izvori')}
          <table className="tabela tabela-sredina">
            <thead>
              <tr>
                <th>Izvor</th>
                <th>Stanje</th>
                <th>Akcija</th>
              </tr>
            </thead>
            <tbody>
              {izvori.map((izvor) => (
                <tr key={izvor.id}>
                  <td>
                    <a href={izvor.adresa} target="_blank" rel="noreferrer">
                      {izvor.naziv}
                    </a>
                  </td>
                  <td>
                    <span className={izvor.aktivan ? 'oznaka' : 'oznaka oznaka-siva'}>
                      {izvor.aktivan ? 'uključen' : 'isključen'}
                    </span>
                  </td>
                  <td>
                    <Dugme vrsta="sporedno" malo naKlik={() => promeniIzvor(izvor)}>
                      {izvor.aktivan ? 'Isključi' : 'Uključi'}
                    </Dugme>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="okvir">
          <h2>Tipovi publikacija</h2>
          <form className="red-polja uz-dugme" onSubmit={dodajTip}>
            <Polje naziv="Novi tip" vrednost={noviTip} naPromenu={setNoviTip} primer="npr. Tehničko rešenje" />
            <Dugme tip="submit">Dodaj</Dugme>
          </form>
          {porukaZa('tipovi')}
          <table className="tabela tabela-sredina">
            <tbody>
              {tipovi.map((tip) => (
                <tr key={tip.id}>
                  <td>{tip.naziv}</td>
                  <td className="broj">
                    <Dugme vrsta="opasno" malo naKlik={() => obrisiTip(tip.id)}>
                      Obriši
                    </Dugme>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

export default Admin;
