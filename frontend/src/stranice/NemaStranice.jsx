import { Link } from 'react-router-dom';

function NemaStranice() {
  return (
    <div className="okvir uzak">
      <h1>Stranica ne postoji</h1>
      <p>Adresa koju ste otvorili ne vodi ni do jedne stranice aplikacije.</p>
      <Link to="/">Nazad na početnu</Link>
    </div>
  );
}

export default NemaStranice;
