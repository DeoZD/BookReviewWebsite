const express = require('express');
const router = express.Router();
const bookpageController = require('../controllers/bookpageController');
const Book = require("../models/Book");

router.get('/bookpage', bookpageController.getBookInfo);

router.get("/edit-book/:olid", async (req, res) => {
    try {
        const book = await Book.findOne({ olid: req.params.olid });
        console.log(book);
        if (!book) return res.status(404).send("Book not found");
        res.render("bookpageform", { book });
    } catch (error) {
        console.error("Error fetching book data:", error);
        res.status(500).send("Error loading book data");
    }
});

module.exports = router;