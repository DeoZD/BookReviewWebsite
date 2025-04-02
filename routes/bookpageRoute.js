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

router.get("/search", async (req, res) => {
    const query = req.query.q;
    if (!query) return res.json([]);

    try {
        const books = await Book.find(
            { title: new RegExp(query, "i") }, 
            "title _id coverPath"
        ).limit(5);

        res.json(books);
    } catch (error) {
        console.error("Error searching books:", error);
        res.status(500).json([]);
    }
});


module.exports = router;
 
