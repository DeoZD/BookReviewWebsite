const User = require("../models/User");  
const Profile = require("../models/Profile");  
const Review = require("../models/Review"); 
const Book = require("../models/Book");
const axios = require("axios");
const mongoose = require("mongoose")

async function fetchBookDetails(olid) {
    try {
        const response = await axios.get(`https://openlibrary.org/works/${olid}.json`);
        if (response.data) {
            return {
                title: response.data.title || "Unknown Book",
                coverPath: `https://covers.openlibrary.org/b/olid/${olid}-M.jpg`,
                olid,
            };
        }
    } catch (error) {
        console.error(`Error fetching book details for OLID: ${olid}`, error);
    }
    return { title: "Unknown Book", coverPath: "/assets/placeholder.jpg", olid };
}

exports.showProfilePage = async (req, res) => {
    
    console.log("User ID received:", req.session.userID);
    
    try {
        let userId = req.session.userID;
        if (!userId) {
            res.redirect("/loginpage");
            return;
        }

        const user =  await User.findById(userId);
        if (!user) {
            return res.status(404).send("User not found.");
        }

        let profile = await Profile.findOneAndUpdate(
            { user: userId },
            { $setOnInsert: { bio: "This user has not added a bio yet.", planToRead: [] } },
            { new: true, upsert: true }
        ).populate("planToRead", "title coverPath");             

        const reviews = await Review.find({ userID: user.userID }).lean();
        const reviewCount = reviews.length;

        console.log("Fetched Reviews Before Processing:", reviews);

        const reviewDetails = await Promise.all(
            reviews.map(async (review) => {
                const book = await fetchBookDetails(review.olid);
                return { ...review, book };
            })
        );

        console.log("Fetched Reviews with Book Data:", reviewDetails);

        const books = await Book.find({}, "title _id coverPath").lean();
        const planToReadBooks = profile.planToRead || [];
        console.log("Profile planToRead:", profile.planToRead);

        let userID = user.userID;
        res.render("profile", { user, profile, reviews: reviewDetails, reviewCount, books, planToReadBooks, userID });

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

        if (!bookID) {
            return res.status(400).json({ message: "Book ID is required." });
        }

        console.log("Received bookID:", bookID);

        const book = await Book.findById(bookID, "title coverPath");
        if (!book) {
            return res.status(404).json({ message: "Book not found." });
        }

        console.log("Book found:", book);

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
};

exports.removeFromPlanToRead = async (req, res) => {
    try {
        const userId = req.params.id;
        const bookId = req.params.bookId;

        const profile = await Profile.findOneAndUpdate(
            { user: userId },
            { $pull: { planToRead: bookId } }, 
            { new: true }
        );

        if (!profile) {
            return res.status(404).json({ message: "Profile not found" });
        }

        res.status(200).json({ message: "Book removed from Plan to Read", profile });
    } catch (error) {
        console.error("Error removing book:", error);
        res.status(500).json({ message: "Error removing book" });
    }
};

