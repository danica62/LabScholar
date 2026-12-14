const express = require('express');
const authKontroler = require('../kontroleri/authKontroler');
const { prijavljen } = require('../middleware/autentifikacija');

const router = express.Router();

router.post('/registracija', authKontroler.registracija);
router.post('/prijava', authKontroler.prijava);
router.post('/odjava', prijavljen, authKontroler.odjava);

module.exports = router;
