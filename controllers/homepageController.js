const Book = require('../models/Book');

exports.getRandomBooks = async (req, res) => {
    try {
        let recommendedBooks = await Book.aggregate([{ $sample: { size: 4 } }]); 
        res.render('HomePage', { recommendedBooks }); 
        console.log(recommendedBooks)
       
    } 
    catch (error) {
        console.error("Error fetching random books:", error);
        res.status(500).send("Error loading random books");
    }
};
