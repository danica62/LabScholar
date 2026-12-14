import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import Polje from '../komponente/Polje';
import Dugme from '../komponente/Dugme';

function Registracija() {
  const [ime, setIme] = useState('');
  const [email, setEmail] = useState('');
  const [zvanje, setZvanje] = useState('');
  const [lozinka, setLozinka] = useState('');
  const [potvrda, setPotvrda] = useState('');
  const [greskePolja, setGreskePolja] = useState({});
  const [greska, setGreska] = useState('');
  const navigate = useNavigate();

  function proveriUnos() {
    const greske = {};

    if (!ime.trim()) {
      greske.ime = 'Unesite ime i prezime';
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      greske.email = 'Email adresa nije ispravna';
    }
    if (lozinka.length < 6) {
      greske.lozinka = 'Lozinka mora imati bar 6 karaktera';
    }
    if (potvrda !== lozinka) {
      greske.potvrda = 'Lozinke se ne poklapaju';
    }

    setGreskePolja(greske);
    return Object.keys(greske).length === 0;
  }

  async function posalji(e) {
    e.preventDefault();
    setGreska('');

    if (!proveriUnos()) {
      return;
    }

    try {
      await api.post('/auth/registracija', { ime, email, zvanje, lozinka });
      navigate('/prijava', { state: { poruka: 'Nalog je napravljen. Sada možete da se prijavite.' } });
    } catch (greskaZahteva) {
      setGreska(porukaGreske(greskaZahteva));
    }
  }

  return (
    <div className="okvir uzak">
      <h1>Registracija</h1>
      <p className="sporedno">Novi nalog dobija ulogu istraživača i može da unosi svoje publikacije.</p>

      <form onSubmit={posalji}>
        <Polje naziv="Ime i prezime" vrednost={ime} naPromenu={setIme} greska={greskePolja.ime} />
        <Polje
          naziv="Email"
          vrednost={email}
          naPromenu={setEmail}
          primer="ime@primer.rs"
          greska={greskePolja.email}
        />
        <Polje naziv="Zvanje (nije obavezno)" vrednost={zvanje} naPromenu={setZvanje} primer="npr. docent" />
        <Polje
          naziv="Lozinka"
          tip="password"
          vrednost={lozinka}
          naPromenu={setLozinka}
          greska={greskePolja.lozinka}
        />
        <Polje
          naziv="Ponovite lozinku"
          tip="password"
          vrednost={potvrda}
          naPromenu={setPotvrda}
          greska={greskePolja.potvrda}
        />
        {greska && <p className="poruka poruka-greska">{greska}</p>}
        <Dugme tip="submit">Napravi nalog</Dugme>
      </form>

      <p className="sporedno">
        Već imate nalog? <Link to="/prijava">Prijavite se</Link>
      </p>
    </div>
  );
}

export default Registracija;
