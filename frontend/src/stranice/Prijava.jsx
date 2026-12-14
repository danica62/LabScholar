import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import Polje from '../komponente/Polje';
import Dugme from '../komponente/Dugme';

function Prijava({ naPrijavu }) {
  const [email, setEmail] = useState('');
  const [lozinka, setLozinka] = useState('');
  const [greska, setGreska] = useState('');
  const lokacija = useLocation();

  // posle uspešne registracije stranica za registraciju šalje poruku preko stanja rute
  const porukaRegistracije = lokacija.state && lokacija.state.poruka;

  async function posalji(e) {
    e.preventDefault();
    setGreska('');

    if (!email || !lozinka) {
      setGreska('Unesite email i lozinku');
      return;
    }

    try {
      const odgovor = await api.post('/auth/prijava', { email, lozinka });
      naPrijavu(odgovor.data);
    } catch (greskaZahteva) {
      setGreska(porukaGreske(greskaZahteva));
    }
  }

  return (
    <div className="okvir uzak">
      <h1>Prijava</h1>

      {porukaRegistracije && <p className="poruka poruka-uspeh">{porukaRegistracije}</p>}

      <form onSubmit={posalji}>
        <Polje naziv="Email" tip="email" vrednost={email} naPromenu={setEmail} primer="ime@primer.rs" />
        <Polje naziv="Lozinka" tip="password" vrednost={lozinka} naPromenu={setLozinka} />
        {greska && <p className="poruka poruka-greska">{greska}</p>}
        <Dugme tip="submit">Prijavi se</Dugme>
      </form>

      <p className="sporedno">
        Nemate nalog? <Link to="/registracija">Registrujte se</Link>
      </p>
    </div>
  );
}

export default Prijava;
