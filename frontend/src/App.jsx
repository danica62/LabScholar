import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import api from './api';
import Zaglavlje from './komponente/Zaglavlje';
import PotrebnaPrijava from './komponente/PotrebnaPrijava';
import Pocetna from './stranice/Pocetna';
import Publikacije from './stranice/Publikacije';
import Publikacija from './stranice/Publikacija';
import Istrazivaci from './stranice/Istrazivaci';
import Profil from './stranice/Profil';
import Prijava from './stranice/Prijava';
import Registracija from './stranice/Registracija';
import MojePublikacije from './stranice/MojePublikacije';
import Izvestaj from './stranice/Izvestaj';
import Admin from './stranice/Admin';
import NemaStranice from './stranice/NemaStranice';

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
          <Route path="/istrazivaci" element={<Istrazivaci />} />
          <Route path="/istrazivaci/:id" element={<Profil />} />
          <Route path="/prijava" element={<Prijava naPrijavu={prijavi} />} />
          <Route path="/registracija" element={<Registracija />} />
          <Route
            path="/moje-publikacije"
            element={
              <PotrebnaPrijava korisnik={korisnik} uloge={['istrazivac', 'rukovodilac']}>
                <MojePublikacije korisnik={korisnik} />
              </PotrebnaPrijava>
            }
          />
          <Route
            path="/izvestaj"
            element={
              <PotrebnaPrijava korisnik={korisnik} uloge={['rukovodilac', 'admin']}>
                <Izvestaj />
              </PotrebnaPrijava>
            }
          />
          <Route
            path="/admin"
            element={
              <PotrebnaPrijava korisnik={korisnik} uloge={['admin']}>
                <Admin korisnik={korisnik} />
              </PotrebnaPrijava>
            }
          />
          <Route path="*" element={<NemaStranice />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
