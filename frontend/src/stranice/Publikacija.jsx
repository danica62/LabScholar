import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import { formatirajDatum } from '../pomocne';
import Dugme from '../komponente/Dugme';

function Publikacija({ korisnik }) {
  const { id } = useParams();
  const [publikacija, setPublikacija] = useState(null);
  const [proveraUToku, setProveraUToku] = useState(false);
  const [poruka, setPoruka] = useState('');
  const [greska, setGreska] = useState('');

  async function ucitaj() {
    try {
      const odgovor = await api.get('/publikacije/' + id);
      setPublikacija(odgovor.data);
    } catch (greskaZahteva) {
      setGreska(porukaGreske(greskaZahteva));
    }
  }

  useEffect(() => {
    ucitaj();
  }, [id]);

  async function osveziCitate() {
    setPoruka('');
    setGreska('');
    setProveraUToku(true);

    try {
      const odgovor = await api.post('/publikacije/' + id + '/provera');

      if (odgovor.data.brojIzvora === 0) {
        setPoruka('Publikacija nije pronađena ni u jednom izvoru.');
      } else {
        setPoruka('Citiranost je proverena. Broj izvora u kojima je publikacija pronađena: ' + odgovor.data.brojIzvora);
      }
      await ucitaj();
    } catch (greskaZahteva) {
      setGreska(porukaGreske(greskaZahteva));
    }

    setProveraUToku(false);
  }

  if (!publikacija) {
    return <p className={greska ? 'poruka poruka-greska' : 'sporedno'}>{greska || 'Učitavanje...'}</p>;
  }

  const jeVlasnik = korisnik && korisnik.id === publikacija.istrazivacId;

  return (
    <div>
      <Link to="/publikacije">&larr; Sve publikacije</Link>

      <div className="dve-kolone razmak-gore">
        <section className="okvir">
          <span className="oznaka">{publikacija.tip.naziv}</span>
          <h1 className="naslov-publikacije">{publikacija.naslov}</h1>
          <p>{publikacija.autori}</p>

          <table className="podaci">
            <tbody>
              <tr>
                <th>Časopis / skup</th>
                <td>{publikacija.casopis}</td>
              </tr>
              <tr>
                <th>Godina</th>
                <td>{publikacija.godina}</td>
              </tr>
              <tr>
                <th>DOI</th>
                <td>
                  {publikacija.doi ? (
                    <a href={'https://doi.org/' + publikacija.doi} target="_blank" rel="noreferrer">
                      {publikacija.doi}
                    </a>
                  ) : (
                    'nije unet'
                  )}
                </td>
              </tr>
              <tr>
                <th>Uneo</th>
                <td>
                  <Link to={'/istrazivaci/' + publikacija.istrazivac.id}>{publikacija.istrazivac.ime}</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="okvir">
          <h2>Citiranost</h2>
          <p className="veliki-broj">{publikacija.brojCitata}</p>
          <p className="sporedno">Poslednja provera: {formatirajDatum(publikacija.poslednjaProvera)}</p>

          {!publikacija.doi && (
            <p className="poruka poruka-napomena">
              Publikacija nema DOI, pa njena citiranost ne može automatski da se prati.
            </p>
          )}

          {publikacija.citiranost.length > 0 && (
            <table className="tabela tabela-sitna">
              <thead>
                <tr>
                  <th>Izvor</th>
                  <th className="broj">Citati</th>
                  <th>Provereno</th>
                </tr>
              </thead>
              <tbody>
                {publikacija.citiranost.map((stavka) => (
                  <tr key={stavka.id}>
                    <td>
                      <a href={stavka.izvor.adresa} target="_blank" rel="noreferrer">
                        {stavka.izvor.naziv}
                      </a>
                    </td>
                    <td className="broj">{stavka.brojCitata}</td>
                    <td className="datum">{formatirajDatum(stavka.datumProvere)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {poruka && <p className="poruka poruka-uspeh">{poruka}</p>}
          {greska && <p className="poruka poruka-greska">{greska}</p>}

          {jeVlasnik && publikacija.doi && (
            <Dugme naKlik={osveziCitate} onemoguceno={proveraUToku}>
              {proveraUToku ? 'Provera je u toku...' : 'Osveži citate'}
            </Dugme>
          )}
        </section>
      </div>
    </div>
  );
}

export default Publikacija;
