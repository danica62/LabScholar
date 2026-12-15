import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import api from './api';
import Zaglavlje from './komponente/Zaglavlje';
import Pocetna from './stranice/Pocetna';
import Publikacije from './stranice/Publikacije';
import Publikacija from './stranice/Publikacija';
import Prijava from './stranice/Prijava';
import Registracija from './stranice/Registracija';

function App() {
  const [korisnik, setKorisnik] = useState(() => JSON.parse(localStorage.getItem('korisnik')));
  const navigate = useNavigate();

  function prijavi(podaci) {
    localStorage.setItem('token', podaci.token);
    localStorage.setItem('korisnik', JSON.stringify(podaci.korisnik));
    setKorisnik(podaci.korisnik);
    navigate('/');
  }

  async function odjavi() {
    try {
      await api.post('/auth/odjava');
    } catch (greska) {
      console.log(greska.message);
    }
    localStorage.removeItem('token');
    localStorage.removeItem('korisnik');
    setKorisnik(null);
    navigate('/');
  }

  return (
    <>
      <Zaglavlje korisnik={korisnik} naOdjavu={odjavi} />
      <main className="sadrzaj">
        <Routes>
          <Route path="/" element={<Pocetna />} />
          <Route path="/publikacije" element={<Publikacije />} />
          <Route path="/publikacije/:id" element={<Publikacija korisnik={korisnik} />} />
          <Route path="/prijava" element={<Prijava naPrijavu={prijavi} />} />
          <Route path="/registracija" element={<Registracija />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
