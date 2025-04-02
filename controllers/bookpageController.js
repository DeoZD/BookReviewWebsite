const axios = require('axios');
const Book = require('../models/Book');

exports.getBookInfo = async (req, res) => {
    if (!req.session.userID) {
        return res.redirect("/login");
    }

    try {
        
        const { olid, id } = req.query;

        if (!olid && !id) {
            return res.status(400).send("Invalid request: Missing book identifier.");
        }

        let book;

        if (olid) {
            console.log(`Fetching book with OLID: ${olid}`);
            book = await Book.findOne({ olid });
        } else if (id) {
            console.log(`Fetching book with MongoDB ID: ${id}`);
            book = await Book.findById(id);
        }


    if (!book && olid){
        console.log(`Fetching book with OLID: ${olid} from API`);
        const bookResponse = await axios.get(`https://openlibrary.org/works/${olid}.json`);
        const bookData = bookResponse.data;
        
        
        const authorKeys = Array.isArray(bookData.authors) ? bookData.authors.map(a => a.key) : [];

        const authors = await Promise.all(authorKeys.map(async (key) => {
            const authorResponse = await axios.get(`https://openlibrary.org/${key}.json`);
            return authorResponse.data.name || "unknown Author"; 
        }));
        const authorString= authors.join(", ");

        if (!bookData){
            return res.status(404).send("Book not Found");
        }

        book = new Book({
            olid: olid,
            title: bookData.title || "Unknown Title",
            authors: authorString,
            summary: bookData.description.value || "No desription yet." ,
            score: 3,
            publisher: bookData.publishers.join(", ") || "Unknown Publisher",
            publishDate: bookData.first_publish_year || bookData.publish_date || "Unknown Publish Date",
            coverPath: "https://covers.openlibrary.org/b/id/"+ bookData.covers[0] + ".jpg"
        });

        console.log(book.coverPath);

        await book.save();
    }
    let isAdmin = req.session.role == "admin"
    console.log(req.session.role)
    console.log(isAdmin)
    res.render('bookpage', {userID: req.session.userID , isAdmin , book});
    }catch (error) {
        console.error("Error fetching book data:", error);
        res.status(500).send("Error loading book info");
    }
};

exports.updateBook = async (req, res) => {

    console.log("UPDATING BOOK");
    try {
        const { olid } = req.params;
        console.log("Updating book with OLID:", olid);

        const updatedBook = req.body;
        const book = await Book.findOneAndUpdate({ olid }, updatedBook, { new: true });

        if (!book) return res.status(404).json({ message: "Book not found" });
        
        res.json({ message: "Book updated successfully", book });
    } catch (error) {
        console.error("Error updating book:", error);

    }
};

exports.updateBook = async (req, res) => {
    try {
        const { olid } = req.params;
        console.log("Updating book with OLID:", olid);

        const updatedBook = req.body;
        const book = await Book.findOneAndUpdate({ olid }, updatedBook, { new: true });

        if (!book) return res.status(404).json({ message: "Book not found" });
        
        res.json({ message: "Book updated successfully", book });
    } catch (error) {
        console.error("Error updating book:", error);

    }
};


exports.deleteBook = async (req, res) => {
        const { olid } = req.params;


        console.log("Deleting book with OLID:", olid);

        await Review.deleteMany({ olid });

        const book = await Book.findOneAndDelete({ olid });

        if (!book) return res.status(404).json({ message: "Book not found" });

};



