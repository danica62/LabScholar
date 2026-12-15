const express = require('express');
const tipoviKontroler = require('../kontroleri/tipoviKontroler');

const router = express.Router();

router.get('/', tipoviKontroler.vratiSve);

module.exports = router;
