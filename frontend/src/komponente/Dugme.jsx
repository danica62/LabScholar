function Dugme({ children, naKlik, tip = 'button', vrsta = 'glavno', malo = false, onemoguceno = false }) {
  const klase = 'dugme dugme-' + vrsta + (malo ? ' dugme-malo' : '');

  return (
    <button type={tip} className={klase} onClick={naKlik} disabled={onemoguceno}>
      {children}
    </button>
  );
}

export default Dugme;
