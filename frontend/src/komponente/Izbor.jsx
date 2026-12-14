function Izbor({ naziv, vrednost, naPromenu, opcije, prazno, greska }) {
  return (
    <label className="polje">
      <span className="polje-naziv">{naziv}</span>
      <select
        value={vrednost}
        className={greska ? 'neispravno' : ''}
        onChange={(e) => naPromenu(e.target.value)}
      >
        {prazno && <option value="">{prazno}</option>}
        {opcije.map((opcija) => (
          <option key={opcija.vrednost} value={opcija.vrednost}>
            {opcija.naziv}
          </option>
        ))}
      </select>
      {greska && <span className="polje-greska">{greska}</span>}
    </label>
  );
}

export default Izbor;
