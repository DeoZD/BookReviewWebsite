const express = require('express');
const router = express.Router();
const bookpageController = require('../controllers/bookpageController');
const Book = require("../models/Book");
const Review = require("../models/Review");

router.get("/bookpage", bookpageController.getBookInfo);

router.get("/edit-book/:id", async (req, res) => {
    console.log("getting book...");
    
    const book = await Book.findOne({ _id: req.params.id });
    if (!book) return res.status(404).send("Book not found");
    res.render("bookpageform", { book });
});

router.put("/update-book/:id", async (req, res) => {
    try {
        const id = req.params.id;  
        console.log("Updating book with ID:", id);

        const updatedBook = req.body;
        const book = await Book.findOneAndUpdate({ _id: id }, updatedBook, { new: true });

        if (!book) return res.status(404).json({ message: "Book not found" });

        res.json({ message: "Book updated successfully", book });
    } catch (error) {
        console.error("Error updating book:", error);
        res.status(500).json({ message: "Error updating book" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;  
        console.log("Deleting book with ID:", id);

        
        await Review.deleteMany({ bookId: id });

        const book = await Book.findOneAndDelete({ _id: id });

        if (!book) return res.status(404).json({ message: "Book not found" });

        res.json({ message: "Book and all reviews deleted successfully" });
    } catch (error) {
        console.error("Error deleting book:", error);
        res.status(500).json({ message: "Error deleting book" });
    }
});

module.exports = router;
