import { Link, NavLink } from 'react-router-dom';
import Dugme from './Dugme';
import { naziviUloga } from '../pomocne';

function Zaglavlje({ korisnik, naOdjavu }) {
  const unosiPublikacije = korisnik && korisnik.uloga !== 'admin';
  const vidiIzvestaj = korisnik && korisnik.uloga !== 'istrazivac';

  return (
    <header className="zaglavlje">
      <div className="zaglavlje-sadrzaj">
        <Link to="/" className="logo">
          Lab<span>Scholar</span>
        </Link>

        <nav className="meni">
          <NavLink to="/" end>
            Početna
          </NavLink>
          <NavLink to="/publikacije">Publikacije</NavLink>
          <NavLink to="/istrazivaci">Istraživači</NavLink>
          {unosiPublikacije && <NavLink to="/moje-publikacije">Moje publikacije</NavLink>}
          {vidiIzvestaj && <NavLink to="/izvestaj">Izveštaj</NavLink>}
          {korisnik && korisnik.uloga === 'admin' && <NavLink to="/admin">Administracija</NavLink>}
        </nav>

        {korisnik ? (
          <div className="nalog">
            <div className="nalog-podaci">
              <strong>{korisnik.ime}</strong>
              <span>{naziviUloga[korisnik.uloga]}</span>
            </div>
            <Dugme vrsta="sporedno" malo naKlik={naOdjavu}>
              Odjava
            </Dugme>
          </div>
        ) : (
          <div className="nalog">
            <Link to="/prijava">Prijava</Link>
            <Link to="/registracija" className="dugme dugme-glavno dugme-malo">
              Registracija
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

export default Zaglavlje;
