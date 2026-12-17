const express = require('express');
const izvoriKontroler = require('../kontroleri/izvoriKontroler');
const { prijavljen, dozvoli } = require('../middleware/autentifikacija');

const router = express.Router();

router.get('/', izvoriKontroler.vratiSve);
router.put('/:id', prijavljen, dozvoli('admin'), izvoriKontroler.izmeni);

module.exports = router;
