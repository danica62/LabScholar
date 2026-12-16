import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import { formatirajDatum } from '../pomocne';
import Dugme from '../komponente/Dugme';
import Polje from '../komponente/Polje';
import Izbor from '../komponente/Izbor';
import Modal from '../komponente/Modal';

const praznaForma = { naslov: '', autori: '', godina: '', casopis: '', doi: '', tipId: '' };

function MojePublikacije({ korisnik }) {
  const [publikacije, setPublikacije] = useState([]);
  const [tipovi, setTipovi] = useState([]);
  const [forma, setForma] = useState(null);
  const [idIzmene, setIdIzmene] = useState(null);
  const [greskaForme, setGreskaForme] = useState('');
  const [cuvanje, setCuvanje] = useState(false);
  const [poruka, setPoruka] = useState('');
  const [greska, setGreska] = useState('');

  async function ucitaj() {
    try {
      const odgovorPublikacije = await api.get('/publikacije', { params: { istrazivacId: korisnik.id } });
      const odgovorTipovi = await api.get('/tipovi-publikacija');
      setPublikacije(odgovorPublikacije.data);
      setTipovi(odgovorTipovi.data);
    } catch (greskaZahteva) {
      setGreska(porukaGreske(greskaZahteva));
    }
  }

  useEffect(() => {
    ucitaj();
  }, []);

  // forma je null dok je modalni prozor zatvoren
  function otvoriDodavanje() {
    setIdIzmene(null);
    setForma(praznaForma);
    setGreskaForme('');
  }

  function otvoriIzmenu(publikacija) {
    setIdIzmene(publikacija.id);
    setForma({
      naslov: publikacija.naslov,
      autori: publikacija.autori,
      godina: publikacija.godina,
      casopis: publikacija.casopis || '',
      doi: publikacija.doi || '',
      tipId: publikacija.tipId
    });
    setGreskaForme('');
  }

  function promeniPolje(polje, vrednost) {
    setForma({ ...forma, [polje]: vrednost });
  }

  function proveriFormu() {
    const ovaGodina = new Date().getFullYear();
    const godina = Number(forma.godina);
    const doi = forma.doi.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//, '');

    if (!forma.naslov || !forma.autori || !forma.godina || !forma.tipId) {
      return 'Naslov, autori, godina i tip su obavezni';
    }
    if (!Number.isInteger(godina) || godina < 1900 || godina > ovaGodina) {
      return 'Godina mora biti između 1900 i ' + ovaGodina;
    }
    if (doi && !/^10\.\d{4,9}\/\S+$/.test(doi)) {
      return 'DOI nije u ispravnom obliku (primer: 10.1000/xyz123)';
    }
    return '';
  }

  async function sacuvaj(e) {
    e.preventDefault();

    const greskaUnosa = proveriFormu();
    if (greskaUnosa) {
      setGreskaForme(greskaUnosa);
      return;
    }

    setGreskaForme('');
    setPoruka('');
    setCuvanje(true);

    try {
      const podaci = { ...forma, godina: Number(forma.godina), tipId: Number(forma.tipId) };

      if (idIzmene) {
        await api.put('/publikacije/' + idIzmene, podaci);
        setPoruka('Publikacija je izmenjena.');
      } else {
        const odgovor = await api.post('/publikacije', podaci);
        setPoruka('Publikacija je sačuvana. Broj pronađenih citata: ' + odgovor.data.brojCitata);
      }

      setForma(null);
      await ucitaj();
    } catch (greskaZahteva) {
      setGreskaForme(porukaGreske(greskaZahteva));
    }

    setCuvanje(false);
  }

  async function obrisi(publikacija) {
    if (!window.confirm('Obrisati publikaciju "' + publikacija.naslov + '"?')) {
      return;
    }

    setPoruka('');
    setGreska('');

    try {
      await api.delete('/publikacije/' + publikacija.id);
      await ucitaj();
    } catch (greskaZahteva) {
      setGreska(porukaGreske(greskaZahteva));
    }
  }

  return (
    <div>
      <div className="naslov-sa-dugmetom">
        <h1>Moje publikacije</h1>
        <Dugme naKlik={otvoriDodavanje}>+ Nova publikacija</Dugme>
      </div>
      <p className="podnaslov">
        Citiranost publikacija koje imaju DOI preuzima se odmah po unosu, a kasnije može da se osveži na stranici
        publikacije.
      </p>

      {poruka && <p className="poruka poruka-uspeh">{poruka}</p>}
      {greska && <p className="poruka poruka-greska">{greska}</p>}

      <div className="okvir">
        {publikacije.length === 0 && <p>Još niste uneli nijednu publikaciju.</p>}

        {publikacije.length > 0 && (
          <table className="tabela">
            <thead>
              <tr>
                <th>Publikacija</th>
                <th>Tip</th>
                <th className="broj">Godina</th>
                <th className="broj">Citirano</th>
                <th>Provereno</th>
                <th>Akcije</th>
              </tr>
            </thead>
            <tbody>
              {publikacije.map((p) => (
                <tr key={p.id}>
                  <td>
                    <Link to={'/publikacije/' + p.id}>{p.naslov}</Link>
                    <p className="sporedno">{p.doi ? 'DOI: ' + p.doi : 'bez DOI, citiranost se ne prati'}</p>
                  </td>
                  <td>{p.tip.naziv}</td>
                  <td className="broj">{p.godina}</td>
                  <td className="broj">{p.brojCitata}</td>
                  <td className="datum">{formatirajDatum(p.poslednjaProvera)}</td>
                  <td>
                    <div className="akcije">
                      <Dugme vrsta="sporedno" malo naKlik={() => otvoriIzmenu(p)}>
                        Izmeni
                      </Dugme>
                      <Dugme vrsta="opasno" malo naKlik={() => obrisi(p)}>
                        Obriši
                      </Dugme>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {forma && (
        <Modal naslov={idIzmene ? 'Izmena publikacije' : 'Nova publikacija'} naZatvaranje={() => setForma(null)}>
          <form onSubmit={sacuvaj}>
            <Polje naziv="Naslov" vrednost={forma.naslov} naPromenu={(v) => promeniPolje('naslov', v)} />
            <Polje
              naziv="Autori"
              vrednost={forma.autori}
              naPromenu={(v) => promeniPolje('autori', v)}
              primer="P. Petrović, M. Marković"
            />
            <div className="red-polja">
              <Izbor
                naziv="Tip"
                vrednost={forma.tipId}
                naPromenu={(v) => promeniPolje('tipId', v)}
                prazno="Izaberite tip"
                opcije={tipovi.map((tip) => ({ vrednost: tip.id, naziv: tip.naziv }))}
              />
              <Polje
                naziv="Godina"
                tip="number"
                vrednost={forma.godina}
                naPromenu={(v) => promeniPolje('godina', v)}
              />
            </div>
            <Polje
              naziv="Časopis / naučni skup"
              vrednost={forma.casopis}
              naPromenu={(v) => promeniPolje('casopis', v)}
            />
            <Polje
              naziv="DOI (potreban za praćenje citiranosti)"
              vrednost={forma.doi}
              naPromenu={(v) => promeniPolje('doi', v)}
              primer="10.1016/j.future.2013.01.010"
            />

            {greskaForme && <p className="poruka poruka-greska">{greskaForme}</p>}

            <Dugme tip="submit" onemoguceno={cuvanje}>
              {cuvanje ? 'Čuvanje i provera citata...' : 'Sačuvaj'}
            </Dugme>
          </form>
        </Modal>
      )}
    </div>
  );
}

export default MojePublikacije;
