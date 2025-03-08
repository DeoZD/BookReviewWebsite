const express = require('express');
const router = express.Router();
const bookpageController = require('../controllers/bookpageController');

router.get('/book', bookpageController.getBookInfo);
console.log("bookController:", bookpageController);
console.log("bookController.getBookPage:", bookpageController.getBookPage);

module.exports = router;