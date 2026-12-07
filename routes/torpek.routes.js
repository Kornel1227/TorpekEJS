const express = require('express');
const router = express.Router();

const torpekController = require('../controllers/torpek.controller.js');

router.get('/', torpekController.getAllTorpekTable);
router.get('/new', torpekController.getNewTorpeForm);
router.get('/edit/:id', torpekController.getEditTorpeForm);
router.get('/delete/:id', torpekController.deleteTorpeForm);

router.post('/new', torpekController.createTorpe);
router.post('/edit/:id', torpekController.updateTorpe);
router.post('/delete/:id', torpekController.deleteTorpe);

module.exports = router;