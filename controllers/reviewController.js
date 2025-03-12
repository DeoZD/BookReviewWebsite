const Review = require("../models/Review");
const User = require("../models/User"); 


exports.getReviews = async (req, res) => {
    try {
        console.log("getting reviews...");
        const olid = req.params.olid;
        const reviews = await Review.find({ olid })

        console.log("Fetched reviews:", reviews);
        res.json(reviews);
    } catch (error) {
        console.error("Error fetching reviews:", error);
        res.status(500).send("Error fetching review");
    }
};


exports.postReview = async (req, res) => {
    console.log("POST request received:", req.body);
    try {
        const { olid, userID, username, content, userScore } = req.body;
        console.log(username);
        if (!userID) {
            return res.status(400).json({ message: "Error: userID is required." });
        }

        const newReview = new Review({
            userID: user.userID,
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


