const express = require('express');
const pageController = require('../controllers/pageController');

const router = express.Router();

router.get('/', pageController.home);
router.get('/about', pageController.about);
router.get('/search', pageController.search);
router.get('/item/:id', pageController.item);

module.exports = router;
