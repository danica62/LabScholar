const express = require('express');
const istrazivaciKontroler = require('../kontroleri/istrazivaciKontroler');

const router = express.Router();

router.get('/', istrazivaciKontroler.vratiSve);
router.get('/:id', istrazivaciKontroler.vratiProfil);

module.exports = router;
