const User = require("../models/User");
const Profile = require("../models/Profile");
const Review = require("../models/Review");


exports.showProfilePage = async (req, res) => {
    try {
        const userId = req.params.id;

        if (!userId) {
            return res.redirect("/login");  // Redirect to login instead of showing an error
        }        

        const user = await User.findById(userId, "username email profilePic").lean();
        if (!user) {
            return res.status(404).send("User not found");
        }

        let profile = await Profile.findOne({ user: userId })
            .populate("booksRead", "title coverPath")
            .populate("planToRead", "title coverPath")
            .lean() || { bio: "No bio available.", booksRead: [], planToRead: [] };

        res.render("profile", { user, profile, reviews: [], reviewCount: 0 });

    } catch (error) {
        console.error("Error fetching profile:", error);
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


