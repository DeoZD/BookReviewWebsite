const express = require('express');
const router = express.Router();
const bookpageController = require('../controllers/bookpageController');
const Book = require("../models/Book");
const Review = require("../models/Review");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");


router.get("/bookpage", authMiddleware, bookpageController.getBookInfo);

router.put("/update-book/:olid",adminMiddleware, bookpageController.updateBook);

router.delete("/:olid", adminMiddleware,bookpageController.deleteBook);

module.exports = router;
 
