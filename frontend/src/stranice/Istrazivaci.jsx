import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import { inicijali } from '../pomocne';
import Dugme from '../komponente/Dugme';

function Istrazivaci() {
  const [istrazivaci, setIstrazivaci] = useState([]);
  const [greska, setGreska] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    async function ucitaj() {
      try {
        const odgovor = await api.get('/istrazivaci');
        setIstrazivaci(odgovor.data);
      } catch (greskaZahteva) {
        setGreska(porukaGreske(greskaZahteva));
      }
    }

    ucitaj();
  }, []);

  return (
    <div>
      <h1>Istraživači</h1>
      <p className="podnaslov">Članovi laboratorije, poređani po broju citata.</p>

      {greska && <p className="poruka poruka-greska">{greska}</p>}

      <div className="kartice">
        {istrazivaci.map((istrazivac) => (
          <div className="okvir kartica" key={istrazivac.id}>
            <div className="kartica-zaglavlje">
              <span className="avatar">{inicijali(istrazivac.ime)}</span>
              <div>
                <h2>{istrazivac.ime}</h2>
                <p className="sporedno">{istrazivac.zvanje}</p>
              </div>
            </div>

            <div className="kartica-brojevi">
              <div>
                <strong>{istrazivac.brojPublikacija}</strong>
                <span>publikacije</span>
              </div>
              <div>
                <strong>{istrazivac.brojCitata}</strong>
                <span>citati</span>
              </div>
              <div>
                <strong>{istrazivac.hIndeks}</strong>
                <span>h-indeks</span>
              </div>
            </div>

            <Dugme vrsta="sporedno" naKlik={() => navigate('/istrazivaci/' + istrazivac.id)}>
              Otvori profil
            </Dugme>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Istrazivaci;
