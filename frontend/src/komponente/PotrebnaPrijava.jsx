import { Navigate } from 'react-router-dom';

// Ako se uloge ne navedu, stranica je dostupna svakom prijavljenom korisniku.
function PotrebnaPrijava({ korisnik, uloge, children }) {
  if (!korisnik) {
    return <Navigate to="/prijava" />;
  }

  if (uloge && !uloge.includes(korisnik.uloga)) {
    return <Navigate to="/" />;
  }

  return children;
}

export default PotrebnaPrijava;
