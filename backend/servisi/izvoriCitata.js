// Za svaki izvor citata postoji jedna funkcija, a njen naziv je isti kao šifra izvora u bazi.
// Funkcija prima DOI publikacije i vraća broj citata,
// ili null ako izvor ne poznaje tu publikaciju.
// DOI se u adresu stavlja pomoću encodeURI, koji ne menja kosu crtu u DOI-ju
// (Semantic Scholar ne prihvata DOI sa kodiranom kosom crtom).

function sacekaj(milisekunde) {
  return new Promise((resolve) => setTimeout(resolve, milisekunde));
}

async function preuzmi(adresa, prviPokusaj = true) {
  const odgovor = await fetch(adresa, {
    headers: { 'User-Agent': 'LabScholar/1.0' },
    signal: AbortSignal.timeout(10000)
  });

  if (odgovor.status === 404) {
    return null;
  }

  // status 429 znači da smo poslali previše zahteva, pa posle kratke pauze probamo još jednom
  if (odgovor.status === 429 && prviPokusaj) {
    await sacekaj(2000);
    return preuzmi(adresa, false);
  }

  if (!odgovor.ok) {
    throw new Error('izvor je vratio status ' + odgovor.status);
  }

  return odgovor.json();
}

async function crossref(doi) {
  const podaci = await preuzmi('https://api.crossref.org/works/' + encodeURI(doi));

  if (!podaci) {
    return null;
  }

  return podaci.message['is-referenced-by-count'];
}

async function openalex(doi) {
  const podaci = await preuzmi('https://api.openalex.org/works/doi:' + encodeURI(doi) + '?select=cited_by_count');

  if (!podaci) {
    return null;
  }

  return podaci.cited_by_count;
}

async function semanticscholar(doi) {
  const adresa =
    'https://api.semanticscholar.org/graph/v1/paper/DOI:' + encodeURI(doi) + '?fields=citationCount';
  const podaci = await preuzmi(adresa);

  if (!podaci) {
    return null;
  }

  return podaci.citationCount;
}

module.exports = { crossref, openalex, semanticscholar };
