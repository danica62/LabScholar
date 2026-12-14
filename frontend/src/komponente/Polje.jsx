function Polje({ naziv, vrednost, naPromenu, tip = 'text', primer, greska }) {
  return (
    <label className="polje">
      <span className="polje-naziv">{naziv}</span>
      <input
        type={tip}
        value={vrednost}
        placeholder={primer}
        className={greska ? 'neispravno' : ''}
        onChange={(e) => naPromenu(e.target.value)}
      />
      {greska && <span className="polje-greska">{greska}</span>}
    </label>
  );
}

export default Polje;
