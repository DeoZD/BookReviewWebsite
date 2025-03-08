const express = require('express');
const router = express.Router();
const bookpageController = require('../controllers/bookpageController');

router.get('/book', bookpageController.getBookInfo);


module.exports = router;