const Review = require("../models/Review");
const User = require("../models/User"); 
const Book = require("../models/Book"); 

exports.getReviews = async (req, res) => {
    try {
        console.log("look for books with id " + req.params.id)
        const id = req.params.id;  
        const reviews = await Review.find({ bookID: id }).sort({ createdAt: -1 });  // Filter by book's id
        console.log(reviews);
        const book = await Book.findById(id); 

        if (!book) {
            return res.status(404).json({ message: "Book not found." });
        }

        // Get average score
        if (reviews.length > 0) {
            const totalScore = reviews.reduce((sum, review) => sum + (parseFloat(review.userScore) || 0), 0);
            const newAvg = totalScore / reviews.length;

            book.score = isNaN(newAvg) ? 0 : newAvg.toFixed(2); 
            await book.save();
        } else {
            book.score = 0; 
            await book.save();
        }

        console.log("Book score updated:", book.score);

        res.json(reviews);
    } catch (error) {
        console.error("Error fetching reviews:", error);
        res.status(500).send("Error fetching reviews");
    }
};

exports.postReview = async (req, res) => {
    console.log("POST request received:", req.body);
    try {
        const { bookID, userID, content, userScore } = req.body; 

        const user = await User.findOne({ userID });

        if (!user) {
            return res.status(400).json({ message: "User not found." });
        }

        const newReview = new Review({
            userID: user.userID,
            username: user.username,
            profilePic: user.profilePic || "/assets/user.png",
            bookID: bookID, 
            content,
            userScore
        });

        await newReview.save();
        
        const updatedComments = await Review.find({ bookID: bookID }); 
        res.status(201).json(updatedComments);
    } catch (error) {
        console.error("Error posting review:", error);
        res.status(500).json({ message: "Error posting review", error });
    }
};

exports.deleteReview = async (req, res) => {
    try {
        const review = await Review.findByIdAndDelete(req.params.id);  
        if (!review) {
            return res.status(404).json({ message: "Review not found" });
        }
        res.status(200).json({ message: "Review deleted successfully" });
    } catch (error) {
        console.error("Error deleting review:", error);
        res.status(500).json({ message: "Server error" });
    }
};
