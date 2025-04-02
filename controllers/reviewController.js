const Review = require("../models/Review");
const User = require("../models/User"); 
const Book = require("../models/Book"); 


exports.getReviews = async (req, res) => {
    try {
        console.log("getting reviews...");
        const olid = req.params.olid;
        const reviews = await Review.find({ olid }).sort({ createdAt: -1 });
        //console.log("Fetched reviews:", reviews);
        const book = await Book.findOne({ olid });

        if (!book) {
            return res.status(404).json({ message: "Book not found." });
        }

       //get average
        if (reviews.length > 0) {
            const totalScore = reviews.reduce((sum, review) => sum + (parseFloat(review.userScore) || 0), 0);
            const newAvg = totalScore / reviews.length;

            book.score = isNaN(newAvg) ? 0 : newAvg.toFixed(2); 
            await book.save();
        } else {
            book.score = 0; 
            await book.save();
        }
       console.log("book score updated: " + book.score);

        res.json(reviews);
    } catch (error) {
        console.error("Error fetching reviews:", error);
        res.status(500).send("Error fetching review");
    }
};


exports.postReview = async (req, res) => {
    console.log("POST request received:", req.body);
    try {
        const { olid, content, userScore } = req.body;

        const userId = req.session.userID;
        console.log(userId);

        if (!userId) {
            return res.status(401).json({ message: "User not logged in." });
        }

        const user = await User.findById(userId);
        
        if (!user) {
            return res.status(400).json({ message: "user not found." });
        }

        
        const newReview = new Review({
            userID: userId,
            username: user.username,
            profilePic: user.profilePic || "/assets/user.png",
            olid,
            content,
            userScore
        });
        await newReview.save();
        
        const updatedComments = await Review.find({ olid });

        res.status(201).json(updatedComments);
    } catch (error) {
        console.error("Error posting review:", error);
        res.status(500).json({ message: "Error posting review", error });
    }
};

exports.deleteReview = async (req, res) => {
    try {
        console.log("deleting " + req.params.id)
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

exports.editReview = async (req, res) => {
    try {
        const { content, userScore } = req.body;
        const reviewId = req.params.id;
        console.log("Incoming PUT request for review ID:", reviewId);


        const review = await Review.findByIdAndUpdate(reviewId, 
            { content, userScore }, 
            { new: true }
        );

        if (!review) {
            return res.status(404).json({ message: "Review not found." });
        }

        res.json({ message: "Review updated successfully", review });
    } catch (error) {
        console.error("Error editing review:", error);
        res.status(500).json({ message: "Error updating review", error });
    }

    
};