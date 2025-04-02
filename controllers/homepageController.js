const Book = require('../models/Book');

exports.getRandomBooks = async (req, res) => {
    try {
        const userID = req.session.userID || null;
        console.log(userID);
        let recommendedBooks = await Book.aggregate([{ $sample: { size: 4 } }]); 
        res.render('HomePage', { userID, recommendedBooks });       
    } 
    catch (error) {
        console.error("Error fetching random books:", error);
        res.status(500).send("Error loading random books");
    }
};

exports.getAbout = (req, res) => {
    const userID = req.session.userID || null;
    res.render('aboutPage', { userID });
};