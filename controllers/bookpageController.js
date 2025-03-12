const axios = require('axios');
const Book = require('../models/Book');

exports.getBookInfo = async (req, res) => {
try{
    console.log(`getting info on ${req.query.olid}`)
    const olid = req.query.olid

    let book = await Book.findOne({ olid });
    
    if (!book){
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
            summary: bookData.description?.value || "No desription yet." ,
            score: 3,
            publisher: bookData.publishers.join(", ") || "Unknown Publisher",
            publishDate: bookData.first_publish_year || bookData.publish_date || "Unknown Publish Date",
            coverPath: "https://covers.openlibrary.org/b/id/"+ bookData.covers[0] + ".jpg"
        });

        console.log(book.coverPath);

        await book.save();
    }
    
    res.render('bookpage', {book});

    }catch(error) {
        console.error("Error fetching book data:", error);
        res.status(500).send("Error loading book info");
    }
};

exports.post