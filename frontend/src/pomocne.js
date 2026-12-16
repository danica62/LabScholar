export const naziviUloga = {
  admin: 'Administrator',
  rukovodilac: 'Rukovodilac',
  istrazivac: 'Istraživač'
};

export function formatirajDatum(datum) {
  if (!datum) {
    return 'nije proveravano';
  }
  return new Date(datum).toLocaleDateString('sr-Latn-RS');
}

export function inicijali(ime) {
  return ime
    .split(' ')
    .map((deo) => deo[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
