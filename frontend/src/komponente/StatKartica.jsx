function StatKartica({ naziv, vrednost }) {
  return (
    <div className="stat-kartica">
      <span className="stat-vrednost">{vrednost}</span>
      <span className="stat-naziv">{naziv}</span>
    </div>
  );
}

export default StatKartica;
