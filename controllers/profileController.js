const User = require("../models/User");
const Profile = require("../models/Profile");
const Review = require("../models/Review");

exports.showProfilePage = async (req, res) => {
    try {
        let userId = req.params.id;

        if (!userId) {
            return res.status(400).send("User ID is required.");
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).send("User not found.");
        }

        let profile = await Profile.findOne({ user: userId });
        if (!profile) {
            profile = await Profile.create({
                user: userId,
                bio: "This user has not added a bio yet.",
                booksRead: [],
                planToRead: []
            });
        }

        const reviews = await Review.find({ user: userId });
        const reviewCount = reviews.length;

        res.render("profile", { user, profile, reviews, reviewCount });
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


