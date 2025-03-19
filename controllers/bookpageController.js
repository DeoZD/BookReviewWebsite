const Book = require('../models/Book');

exports.getBookInfo = async (req, res) => {
    try {
        const { id } = req.query;  

        if (!id) {
            return res.status(400).send("Invalid request: Missing book identifier.");
        }

        console.log(`Fetching book with MongoDB ID: ${id}`);


        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).send("Book not found");
        }
        res.render('bookpage', { book });

    } catch (error) {
        console.error("Error fetching book data:", error);
        res.status(500).send("Error loading book info");
    }
};
