const express = require('express');
const router = express.Router();
const bookpageController = require('../controllers/bookpageController');
const Book = require("../models/Book");

router.get('/', bookpageController.getBookInfo);

router.get("/edit-book/:olid", async (req, res) => {
    console.log("getting book...");
    const book = await Book.findOne({ olid: req.params.olid });
    if (!book) return res.status(404).send("Book not found");
    res.render("bookpageform", { book });
});


router.post('/',)

module.exports = router;
