const express = require('express');
const izvestajiKontroler = require('../kontroleri/izvestajiKontroler');
const { prijavljen, dozvoli } = require('../middleware/autentifikacija');

const router = express.Router();

router.get('/pregled', izvestajiKontroler.pregled);
router.get('/po-istrazivacima', prijavljen, dozvoli('rukovodilac', 'admin'), izvestajiKontroler.poIstrazivacima);

module.exports = router;
