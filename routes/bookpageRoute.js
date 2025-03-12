const express = require('express');
const router = express.Router();
const bookpageController = require('../controllers/bookpageController');
const Book = require("../models/Book");
const Review = require("../models/Review");



router.get("/bookpage", bookpageController.getBookInfo)

router.get("/edit-book/:olid", async (req, res) => {
    console.log("getting book...");
    const book = await Book.findOne({ olid: req.params.olid });
    if (!book) return res.status(404).send("Book not found");
    res.render("bookpageform", { book });
});

router.put("/update-book/:olid", async (req, res) => {
    try {
        const { olid } = req.params;
        console.log("Updating book with OLID:", olid);

        const updatedBook = req.body;
        const book = await Book.findOneAndUpdate({ olid }, updatedBook, { new: true });

        if (!book) return res.status(404).json({ message: "Book not found" });
        
        res.json({ message: "Book updated successfully", book });
    } catch (error) {
        console.error("Error updating book:", error);
        res.status(500).json({ message: "Error updating book" });
    }
});

router.delete("/:olid", async (req, res) => {
    try {
        const { olid } = req.params;

        console.log("Deleting book with OLID:", olid);

        await Review.deleteMany({ olid });

        const book = await Book.findOneAndDelete({ olid });

        if (!book) return res.status(404).json({ message: "Book not found" });

        res.json({ message: "Book and all reviews deleted successfully" });
    } catch (error) {
        console.error("Error deleting book:", error);
        res.status(500).json({ message: "Error deleting book" });
    }
});

module.exports = router;

