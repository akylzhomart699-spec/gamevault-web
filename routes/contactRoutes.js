const express = require('express');
const contactController = require('../controllers/contactController');

const router = express.Router();

router.get('/', contactController.showForm);
router.post('/', contactController.submitForm);

module.exports = router;
