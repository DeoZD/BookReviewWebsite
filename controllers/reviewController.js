const Review = require("../models/Review");
const User = require("../models/User"); 


exports.getReviews = async (req, res) => {
    try {
        const olid = req.params.olid;
        const reviews = await Review.find({ olid })
           // .populate("userID", "username")
        //    .sort({ createdAt: -1 });

        console.log("Fetched reviews:", reviews);
        res.json(reviews);
    } catch (error) {
        console.error("Error fetching reviews:", error);
        res.status(500).send("Error fetching review");
    }
};


exports.postReview = async (req, res) => {
    try {
        const { olid, userID, content, userScore } = req.body; 

        const user = await User.findById(userID); 
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const newComment = new Review({ olid, userID, content, userScore });
        await newComment.save();

        res.status(201).json(newComment);
    } catch (error) {
        console.error("Error posting review:", error);
        res.status(500).json({ message: "Error posting review", error });
    }
};
