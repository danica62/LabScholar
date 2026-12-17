import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { porukaGreske } from '../api';

const kolone = [
  { kljuc: 'publikacije', naziv: 'Publikacije' },
  { kljuc: 'citati', naziv: 'Citati' },
  { kljuc: 'hIndeks', naziv: 'h-indeks' }
];

function Izvestaj() {
  const [redovi, setRedovi] = useState([]);
  const [redosled, setRedosled] = useState('citati');
  const [greska, setGreska] = useState('');

  useEffect(() => {
    async function ucitaj() {
      try {
        const odgovor = await api.get('/izvestaji/po-istrazivacima');
        setRedovi(odgovor.data);
      } catch (greskaZahteva) {
        setGreska(porukaGreske(greskaZahteva));
      }
    }

    ucitaj();
  }, []);

  // redovi se ređaju opadajuće po koloni na čiji naziv je korisnik kliknuo
  const poredjani = [...redovi].sort((a, b) => b[redosled] - a[redosled]);

  function zbir(kljuc) {
    return redovi.reduce((ukupno, red) => ukupno + red[kljuc], 0);
  }

  return (
    <div>
      <h1>Izveštaj laboratorije</h1>
      <p className="podnaslov">Broj publikacija, broj citata i h-indeks za svakog istraživača laboratorije.</p>

      {greska && <p className="poruka poruka-greska">{greska}</p>}

      <div className="okvir">
        <table className="tabela">
          <thead>
            <tr>
              <th>Istraživač</th>
              <th>Zvanje</th>
              {kolone.map((kolona) => (
                <th className="broj" key={kolona.kljuc}>
                  <button type="button" className="dugme-kolone" onClick={() => setRedosled(kolona.kljuc)}>
                    {kolona.naziv} {redosled === kolona.kljuc && '▾'}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {poredjani.map((red) => (
              <tr key={red.id}>
                <td>
                  <Link to={'/istrazivaci/' + red.id}>{red.istrazivac}</Link>
                </td>
                <td>{red.zvanje}</td>
                <td className="broj">{red.publikacije}</td>
                <td className="broj">{red.citati}</td>
                <td className="broj">{red.hIndeks}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td>Ukupno</td>
              <td></td>
              <td className="broj">{zbir('publikacije')}</td>
              <td className="broj">{zbir('citati')}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

export default Izvestaj;
