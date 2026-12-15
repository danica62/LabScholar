import { Link } from 'react-router-dom';

function StavkaPublikacije({ publikacija }) {
  return (
    <div className="stavka">
      <div>
        <Link to={'/publikacije/' + publikacija.id} className="stavka-naslov">
          {publikacija.naslov}
        </Link>
        <p>{publikacija.autori}</p>
        <p className="sporedno">
          {publikacija.casopis && publikacija.casopis + ', '}
          {publikacija.godina} &middot; {publikacija.tip.naziv}
        </p>
      </div>
      <div className="stavka-citati">
        <strong>{publikacija.brojCitata}</strong>
        <span>citirano</span>
      </div>
    </div>
  );
}

export default StavkaPublikacije;
