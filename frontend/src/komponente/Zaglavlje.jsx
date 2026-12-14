import { Link, NavLink } from 'react-router-dom';

function Zaglavlje() {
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
        </nav>
      </div>
    </header>
  );
}

export default Zaglavlje;
