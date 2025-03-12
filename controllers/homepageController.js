const Book = require('../models/Book');

exports.getRandomBooks = async (req, res) => {
    try {
        let recommendedBooks;
        let isValid = false;
    
        while (!isValid){
            recommendedBooks = await Book.aggregate([{ $sample: { size: 4 } }]); 
            isValid = recommendedBooks.every(book => book.coverID >= 0);
        }

        if (isValid){
            res.render('HomePage', { recommendedBooks }); 
            console.log(recommendedBooks)
        }
        else{
            console.error("Error fetching random books:", error);
            res.status(500).send("Error loading random books");
        }
    } 
    catch (error) {
        console.error("Error fetching random books:", error);
        res.status(500).send("Error loading random books");
    }
};
