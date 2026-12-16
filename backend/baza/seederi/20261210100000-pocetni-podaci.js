const bcrypt = require('bcryptjs');

const korisnici = [
  { ime: 'Nikola Ilić', email: 'admin@labscholar.rs', lozinka: 'admin123', uloga: 'admin', zvanje: 'administrator sistema' },
  { ime: 'Vesna Pavlović', email: 'vesna@labscholar.rs', lozinka: 'rukovodilac123', uloga: 'rukovodilac', zvanje: 'redovni profesor' },
  { ime: 'Milan Stojanović', email: 'milan@labscholar.rs', lozinka: 'istrazivac123', uloga: 'istrazivac', zvanje: 'vanredni profesor' },
  { ime: 'Jovana Nikolić', email: 'jovana@labscholar.rs', lozinka: 'istrazivac123', uloga: 'istrazivac', zvanje: 'docent' },
  { ime: 'Stefan Đorđević', email: 'stefan@labscholar.rs', lozinka: 'istrazivac123', uloga: 'istrazivac', zvanje: 'asistent' }
];

const tipovi = [
  'Rad u časopisu',
  'Rad na konferenciji',
  'Poglavlje u knjizi',
  'Monografija',
  'Doktorska disertacija'
];

const izvori = [
  { naziv: 'Crossref', sifra: 'crossref', adresa: 'https://www.crossref.org' },
  { naziv: 'OpenAlex', sifra: 'openalex', adresa: 'https://openalex.org' },
  { naziv: 'Semantic Scholar', sifra: 'semanticscholar', adresa: 'https://www.semanticscholar.org' }
];

// tip i istrazivac su redni brojevi iz nizova iznad (počinju od 1), a to su ujedno i id vrednosti u bazi.
// citati su brojevi citata po izvorima. Ako izvor nije naveden, on ne poznaje tu publikaciju.
const publikacije = [
  {
    naslov: 'A framework for IoT-based smart classroom environments',
    autori: 'V. Pavlović, M. Stojanović, J. Nikolić',
    godina: 2018,
    casopis: 'International Journal of Smart Learning',
    doi: '10.5555/labscholar.2018.001',
    tip: 1,
    istrazivac: 2,
    citati: { crossref: 64, openalex: 75, semanticscholar: 81 }
  },
  {
    naslov: 'E-business models in the era of digital transformation: a systematic review',
    autori: 'V. Pavlović, J. Nikolić',
    godina: 2020,
    casopis: 'Journal of Digital Business Research',
    doi: '10.5555/labscholar.2020.002',
    tip: 1,
    istrazivac: 2,
    citati: { crossref: 58, openalex: 69, semanticscholar: 66 }
  },
  {
    naslov: 'Crowdsourcing models for smart city services',
    autori: 'V. Pavlović, M. Stojanović',
    godina: 2016,
    casopis: 'International Conference on Digital Business and Smart Cities',
    doi: '10.5555/labscholar.2016.003',
    tip: 2,
    istrazivac: 2,
    citati: { crossref: 24, openalex: 31, semanticscholar: 35 }
  },
  {
    naslov: 'Digitalno poslovanje: modeli i tehnologije',
    autori: 'V. Pavlović',
    godina: 2019,
    casopis: 'Univerzitetska izdanja, Beograd',
    doi: '10.5555/labscholar.2019.004',
    tip: 4,
    istrazivac: 2,
    citati: { openalex: 25, semanticscholar: 21 }
  },
  {
    naslov: 'Blockchain-based management of academic credentials',
    autori: 'V. Pavlović, S. Đorđević',
    godina: 2022,
    casopis: 'Journal of Information Systems in Education',
    doi: '10.5555/labscholar.2022.005',
    tip: 1,
    istrazivac: 2,
    citati: { crossref: 29, openalex: 33, semanticscholar: 36 }
  },
  {
    naslov: 'Machine learning methods for predicting student performance in e-learning',
    autori: 'M. Stojanović, V. Pavlović, S. Đorđević',
    godina: 2019,
    casopis: 'Computers and Learning Analytics',
    doi: '10.5555/labscholar.2019.006',
    tip: 1,
    istrazivac: 3,
    citati: { crossref: 66, openalex: 74, semanticscholar: 79 }
  },
  {
    naslov: 'Edge computing architecture for wearable health monitoring',
    autori: 'M. Stojanović, S. Đorđević',
    godina: 2021,
    casopis: 'Journal of Pervasive Systems',
    doi: '10.5555/labscholar.2021.007',
    tip: 1,
    istrazivac: 3,
    citati: { crossref: 33, openalex: 39, semanticscholar: 37 }
  },
  {
    naslov: 'Primena interneta inteligentnih uređaja u pametnim zgradama',
    autori: 'M. Stojanović, V. Pavlović',
    godina: 2017,
    casopis: 'Simpozijum o informacionim tehnologijama i sistemima',
    doi: '10.5555/labscholar.2017.008',
    tip: 2,
    istrazivac: 3,
    citati: { openalex: 13, semanticscholar: 9 }
  },
  {
    naslov: 'Big data analytics in higher education',
    autori: 'M. Stojanović, J. Nikolić',
    godina: 2020,
    casopis: 'Handbook of Research on Digital Education',
    doi: '10.5555/labscholar.2020.009',
    tip: 3,
    istrazivac: 3,
    citati: { crossref: 15, openalex: 19, semanticscholar: 18 }
  },
  {
    naslov: 'User acceptance of mobile payment services: an extended TAM approach',
    autori: 'J. Nikolić, V. Pavlović',
    godina: 2021,
    casopis: 'Electronic Commerce Studies',
    doi: '10.5555/labscholar.2021.010',
    tip: 1,
    istrazivac: 4,
    citati: { crossref: 43, openalex: 49, semanticscholar: 52 }
  },
  {
    naslov: 'Gamification in digital marketing campaigns',
    autori: 'J. Nikolić, S. Đorđević',
    godina: 2023,
    casopis: 'International Conference on Digital Business and Smart Cities',
    doi: '10.5555/labscholar.2023.011',
    tip: 2,
    istrazivac: 4,
    citati: { crossref: 11, openalex: 15, semanticscholar: 13 }
  },
  {
    naslov: 'Modeli usvajanja mobilnih servisa elektronske uprave',
    autori: 'J. Nikolić',
    godina: 2019,
    casopis: 'Univerzitet u Beogradu',
    doi: null,
    tip: 5,
    istrazivac: 4,
    citati: {}
  },
  {
    naslov: 'Federated learning for privacy-preserving IoT analytics',
    autori: 'S. Đorđević, M. Stojanović',
    godina: 2024,
    casopis: 'Journal of Pervasive Systems',
    doi: '10.5555/labscholar.2024.013',
    tip: 1,
    istrazivac: 5,
    citati: { crossref: 12, openalex: 15, semanticscholar: 17 }
  },
  {
    naslov: 'Chatbot support for student services: a case study',
    autori: 'S. Đorđević, J. Nikolić',
    godina: 2025,
    casopis: 'International Conference on Digital Business and Smart Cities',
    doi: '10.5555/labscholar.2025.014',
    tip: 2,
    istrazivac: 5,
    citati: { crossref: 3, openalex: 4, semanticscholar: 4 }
  },
  {
    naslov: 'Detekcija anomalija u senzorskim mrežama primenom dubokog učenja',
    autori: 'S. Đorđević, M. Stojanović',
    godina: 2026,
    casopis: 'Simpozijum o informacionim tehnologijama i sistemima',
    doi: '10.5555/labscholar.2026.015',
    tip: 2,
    istrazivac: 5,
    citati: {}
  }
];

module.exports = {
  async up(queryInterface) {
    const sada = new Date();

    await queryInterface.bulkInsert(
      'Korisnici',
      korisnici.map((k, indeks) => ({
        id: indeks + 1,
        ime: k.ime,
        email: k.email,
        lozinka: bcrypt.hashSync(k.lozinka, 10),
        uloga: k.uloga,
        zvanje: k.zvanje,
        createdAt: sada,
        updatedAt: sada
      }))
    );

    await queryInterface.bulkInsert(
      'TipoviPublikacija',
      tipovi.map((naziv, indeks) => ({ id: indeks + 1, naziv, createdAt: sada, updatedAt: sada }))
    );

    await queryInterface.bulkInsert(
      'Izvori',
      izvori.map((izvor, indeks) => ({ id: indeks + 1, ...izvor, aktivan: true, createdAt: sada, updatedAt: sada }))
    );

    const redoviPublikacija = [];
    const redoviCitiranosti = [];

    publikacije.forEach((p, indeks) => {
      const publikacijaId = indeks + 1;

      izvori.forEach((izvor, indeksIzvora) => {
        if (p.citati[izvor.sifra] !== undefined) {
          redoviCitiranosti.push({
            publikacijaId,
            izvorId: indeksIzvora + 1,
            brojCitata: p.citati[izvor.sifra],
            datumProvere: sada,
            createdAt: sada,
            updatedAt: sada
          });
        }
      });

      redoviPublikacija.push({
        id: publikacijaId,
        naslov: p.naslov,
        autori: p.autori,
        godina: p.godina,
        casopis: p.casopis,
        doi: p.doi,
        brojCitata: Math.max(0, ...Object.values(p.citati)),
        poslednjaProvera: p.doi ? sada : null,
        tipId: p.tip,
        istrazivacId: p.istrazivac,
        createdAt: sada,
        updatedAt: sada
      });
    });

    await queryInterface.bulkInsert('Publikacije', redoviPublikacija);
    await queryInterface.bulkInsert('Citiranosti', redoviCitiranosti);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Citiranosti', null, {});
    await queryInterface.bulkDelete('Publikacije', null, {});
    await queryInterface.bulkDelete('Izvori', null, {});
    await queryInterface.bulkDelete('TipoviPublikacija', null, {});
    await queryInterface.bulkDelete('Korisnici', null, {});
  }
};
