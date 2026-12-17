const express = require('express');
const korisniciKontroler = require('../kontroleri/korisniciKontroler');
const { prijavljen, dozvoli } = require('../middleware/autentifikacija');

const router = express.Router();

router.get('/', prijavljen, dozvoli('admin'), korisniciKontroler.vratiSve);
router.put('/:id', prijavljen, dozvoli('admin'), korisniciKontroler.promeniUlogu);

module.exports = router;
