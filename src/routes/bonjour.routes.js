const express = require('express');
const router = express.Router();
const bonjourController = require('../controllers/bonjour.controller');

// GET /api/bonjour
// GET /api/bonjour?nom=John
router.get('/', bonjourController.direBonjour);

module.exports = router;
