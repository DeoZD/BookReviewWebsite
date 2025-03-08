const axios = require('axios');
const Book = require('../models/bookpageModel');

exports.getBookInfo = async (req, res) => {
try{
    const olid = req.query.olid
    const bookResponse = await axios.get(`https://openlibrary.org/works/${olid}.json`);
    const bookData = bookResponse.data;
    
    
    const authorKeys = Array.isArray(bookData.authors) ? bookData.authors.map(a => a.key) : [];

    const authors = await Promise.all(authorKeys.map(async (key) => {
        const authorResponse = await axios.get(`https://openlibrary.org/${key}.json`);
        return authorResponse.data.name || "unknown Author"; 
    }));

    const authorString= authors.join(", ");
    console.log(authorString);


    if (!bookData){
        return res.status(404).send("Book not Found");
    }

    const book = new Book({
        title: bookData.title || "Unknown Title",
        authors: authorString,
        summary: bookData.description?.value || "No desription yet." ,
        score: 3,
        publisher: bookData.publishers.join(", ") || "Unknown Publisher",
        publishDate: bookData.first_publish_year || bookData.publish_date || "Unknown Publish Date",
        coverID: bookData.covers[0]
    })

    res.render('bookpage', {book});
}catch(error) {
    console.error("Error fetching book data:", error);
    res.status(500).send("Error loading book info");
}
};