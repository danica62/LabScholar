function saberi(brojevi) {
  return brojevi.reduce((zbir, broj) => zbir + broj, 0);
}

// h-indeks je najveći broj h takav da h publikacija ima bar po h citata
function hIndeks(citati) {
  const opadajuce = [...citati].sort((a, b) => b - a);
  let h = 0;

  while (h < opadajuce.length && opadajuce[h] >= h + 1) {
    h++;
  }

  return h;
}

// i10-indeks je broj publikacija sa najmanje 10 citata
function i10Indeks(citati) {
  return citati.filter((broj) => broj >= 10).length;
}

module.exports = { saberi, hIndeks, i10Indeks };
