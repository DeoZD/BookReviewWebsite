const express = require('express');
const router = express.Router();
const bookpageController = require('../controllers/bookpageController');

router.get('/bookpage', bookpageController.getBookInfo);


module.exports = router;