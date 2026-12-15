const express = require('express');
const publikacijeKontroler = require('../kontroleri/publikacijeKontroler');
const { prijavljen, dozvoli } = require('../middleware/autentifikacija');

const router = express.Router();
const autor = dozvoli('istrazivac', 'rukovodilac');

router.get('/', publikacijeKontroler.vratiSve);
router.get('/:id', publikacijeKontroler.vratiJednu);
router.post('/', prijavljen, autor, publikacijeKontroler.dodaj);
router.put('/:id', prijavljen, autor, publikacijeKontroler.izmeni);
router.delete('/:id', prijavljen, autor, publikacijeKontroler.obrisi);
router.post('/:id/provera', prijavljen, autor, publikacijeKontroler.osveziCitate);

module.exports = router;
