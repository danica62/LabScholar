const express = require('express');
const tipoviKontroler = require('../kontroleri/tipoviKontroler');
const { prijavljen, dozvoli } = require('../middleware/autentifikacija');

const router = express.Router();

router.get('/', tipoviKontroler.vratiSve);
router.post('/', prijavljen, dozvoli('admin'), tipoviKontroler.dodaj);
router.delete('/:id', prijavljen, dozvoli('admin'), tipoviKontroler.obrisi);

module.exports = router;
