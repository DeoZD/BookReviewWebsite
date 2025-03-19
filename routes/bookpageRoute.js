const express = require('express');
const router = express.Router();
const bookpageController = require('../controllers/bookpageController');
const Book = require("../models/Book");
const Review = require("../models/Review");



router.get("/bookpage", bookpageController.getBookInfo);

router.put("/update-book/:olid", bookpageController.updateBook);

router.delete("/:olid", bookpageController.deleteBook);

module.exports = router;

