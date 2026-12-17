import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import StatKartica from '../komponente/StatKartica';
import StavkaPublikacije from '../komponente/StavkaPublikacije';

function Pocetna() {
  const [pregled, setPregled] = useState(null);
  const [istrazivaci, setIstrazivaci] = useState([]);
  const [greska, setGreska] = useState('');

  useEffect(() => {
    async function ucitaj() {
      try {
        const odgovorPregled = await api.get('/izvestaji/pregled');
        const odgovorIstrazivaci = await api.get('/istrazivaci');
        setPregled(odgovorPregled.data);
        setIstrazivaci(odgovorIstrazivaci.data);
      } catch (greskaZahteva) {
        setGreska(porukaGreske(greskaZahteva));
      }
    }

    ucitaj();
  }, []);

  if (greska) {
    return <p className="poruka poruka-greska">{greska}</p>;
  }

  if (!pregled) {
    return <p className="sporedno">Učitavanje...</p>;
  }

  return (
    <div>
      <h1>Naučno-istraživačka laboratorija</h1>
      <p className="podnaslov">
        Publikacije istraživača laboratorije i njihova citiranost, koja se preuzima iz više izvora.
      </p>

      <div className="statistike">
        <StatKartica naziv="Istraživači" vrednost={pregled.brojIstrazivaca} />
        <StatKartica naziv="Publikacije" vrednost={pregled.brojPublikacija} />
        <StatKartica naziv="Citati" vrednost={pregled.brojCitata} />
        <StatKartica naziv="h-indeks laboratorije" vrednost={pregled.hIndeks} />
      </div>

      <div className="dve-kolone">
        <section className="okvir">
          <div className="okvir-zaglavlje">
            <h2>Najcitiranije publikacije</h2>
            <Link to="/publikacije">Sve publikacije</Link>
          </div>
          {pregled.najcitiranije.map((publikacija) => (
            <StavkaPublikacije key={publikacija.id} publikacija={publikacija} />
          ))}
        </section>

        <section className="okvir">
          <div className="okvir-zaglavlje">
            <h2>Najcitiraniji istraživači</h2>
            <Link to="/istrazivaci">Svi istraživači</Link>
          </div>
          {istrazivaci.slice(0, 5).map((istrazivac) => (
            <div className="stavka" key={istrazivac.id}>
              <div>
                <Link to={'/istrazivaci/' + istrazivac.id} className="stavka-naslov">
                  {istrazivac.ime}
                </Link>
                <p className="sporedno">{istrazivac.zvanje}</p>
              </div>
              <div className="stavka-citati">
                <strong>{istrazivac.brojCitata}</strong>
                <span>citati</span>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

export default Pocetna;
