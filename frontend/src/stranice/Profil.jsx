import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import { inicijali } from '../pomocne';

function Profil() {
  const { id } = useParams();
  const [profil, setProfil] = useState(null);
  const [redosled, setRedosled] = useState('citati');
  const [greska, setGreska] = useState('');

  useEffect(() => {
    async function ucitaj() {
      try {
        const odgovor = await api.get('/istrazivaci/' + id);
        setProfil(odgovor.data);
      } catch (greskaZahteva) {
        setGreska(porukaGreske(greskaZahteva));
      }
    }

    ucitaj();
  }, [id]);

  if (!profil) {
    return <p className={greska ? 'poruka poruka-greska' : 'sporedno'}>{greska || 'Učitavanje...'}</p>;
  }

  // server vraća publikacije poređane po broju citata
  const publikacije = [...profil.publikacije];
  if (redosled === 'godina') {
    publikacije.sort((a, b) => b.godina - a.godina);
  }

  return (
    <div>
      <Link to="/istrazivaci">&larr; Svi istraživači</Link>

      <div className="dve-kolone razmak-gore">
        <div>
          <section className="okvir profil-zaglavlje">
            <span className="avatar avatar-veliki">{inicijali(profil.istrazivac.ime)}</span>
            <div>
              <h1>{profil.istrazivac.ime}</h1>
              <p>{profil.istrazivac.zvanje}</p>
              <p className="sporedno">{profil.istrazivac.email}</p>
            </div>
          </section>

          <section className="okvir">
            {publikacije.length === 0 && <p>Istraživač još nije uneo nijednu publikaciju.</p>}

            {publikacije.length > 0 && (
              <table className="tabela">
                <thead>
                  <tr>
                    <th>Publikacija</th>
                    <th className="broj">
                      <button type="button" className="dugme-kolone" onClick={() => setRedosled('citati')}>
                        Citirano {redosled === 'citati' && '▾'}
                      </button>
                    </th>
                    <th className="broj">
                      <button type="button" className="dugme-kolone" onClick={() => setRedosled('godina')}>
                        Godina {redosled === 'godina' && '▾'}
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {publikacije.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <Link to={'/publikacije/' + p.id}>{p.naslov}</Link>
                        <p className="sporedno">{p.autori}</p>
                        <p className="sporedno">{p.casopis}</p>
                      </td>
                      <td className="broj">{p.brojCitata}</td>
                      <td className="broj">{p.godina}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </div>

        <section className="okvir">
          <h2>Citiranost</h2>
          <table className="tabela tabela-sitna">
            <tbody>
              <tr>
                <td>Publikacije</td>
                <td className="broj">{profil.publikacije.length}</td>
              </tr>
              <tr>
                <td>Citati</td>
                <td className="broj">{profil.brojCitata}</td>
              </tr>
              <tr>
                <td>h-indeks</td>
                <td className="broj">{profil.hIndeks}</td>
              </tr>
              <tr>
                <td>i10-indeks</td>
                <td className="broj">{profil.i10Indeks}</td>
              </tr>
            </tbody>
          </table>
          <p className="sporedno">
            h-indeks je najveći broj h takav da h publikacija ima bar po h citata. i10-indeks je broj publikacija
            sa najmanje 10 citata.
          </p>
        </section>
      </div>
    </div>
  );
}

export default Profil;
