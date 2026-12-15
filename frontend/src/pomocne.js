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
