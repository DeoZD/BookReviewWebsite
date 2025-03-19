const User = require("../models/User");  
const Profile = require("../models/Profile");  
const Review = require("../models/Review"); 
const Book = require("../models/Book");


exports.showProfilePage = async (req, res) => {
    console.log("User ID received:", req.params.id);

    try {
        let userId = req.params.id;

        if (!userId) {
            return res.status(400).send("User ID is required.");
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).send("User not found.");
        }

        let profile = await Profile.findOneAndUpdate(
            { user: userId },
            { $setOnInsert: { bio: "This user has not added a bio yet.", booksRead: [], planToRead: [] } },
            { new: true, upsert: true }
        );
        

        const reviews = await Review.find({ userID: userId })
            .populate("bookID", "title coverPath") 
            .sort({ createdAt: -1 }) 
            .lean();
        const reviewCount = reviews.length;

        const books = await Book.find({}, "title _id coverPath").lean();
        console.log("Books fetched:", books);


        res.render("profile", { user, profile, reviews, reviewCount, books });
    } catch (error) {
        console.error("Error loading profile:", error);
        res.status(500).send("Error loading profile.");
    }
};

exports.editProfile = async (req, res) => {
    try {
        const userId = req.params.id;
        const { bio } = req.body;

        const profile = await Profile.findOneAndUpdate(
            { user: userId },
            { bio },
            { new: true, upsert: true }
        );

        res.redirect(`/profile/${userId}`);
    } catch (error) {
        console.error("Error updating profile:", error);
        res.status(500).send("Error updating profile.");
    }
};

exports.addToPlanToRead = async (req, res) => {
    try {
        const userId = req.params.id;  
        const { bookID } = req.body;
        const book = await Book.findById(bookID);
        console.log("Book Found:", book); 
        if (!book) {
            return res.status(404).json({ message: "Book not found." });
        }


        if (!bookID) {
            return res.status(400).json({ message: "Book ID is required." });
        }

        const profile = await Profile.findOneAndUpdate(
            { user: userId },
            { $addToSet: { planToRead: book._id } }, 
            { new: true, upsert: true }
        ).populate("planToRead", "title coverPath");
        
        console.log("Updated Profile:", profile);                   

        res.status(200).json({ message: "Book added to Plan to Read", profile });
    } catch (error) {
        console.error("Error adding book:", error);
        res.status(500).json({ message: "Error adding book" });
    }
    console.log("Received request to add book:", req.body);
    console.log("User ID:", req.params.id);
    console.log("Book ID:", req.body.bookID);
};
