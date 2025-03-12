const axios = require('axios');
const Book = require('../models/Book');

exports.getBookInfo = async (req, res) => {
    try {
        const { olid, id } = req.query;  // Get identifier from query parameters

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
    
    res.render('bookpage', {book});
    }catch (error) {
        console.error("Error fetching book data:", error);
        res.status(500).send("Error loading book info");
    }
};

exports.post;