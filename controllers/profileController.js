exports.showProfilePage = async (req, res) => {
    try {
        const userId = req.user?.id?.toString();
        if (!userId) {
            return res.status(401).send("Unauthorized: No user ID found.");
        }

        const user = await User.findById(userId, "username email profilePic").lean();
        if (!user) {
            return res.status(404).send("User not found");
        }

        let profile = await Profile.findOne({ user: userId })
            .populate("booksRead", "title coverPath")
            .populate("planToRead", "title coverPath")        
            .lean() || { bio: "No bio available.", booksRead: [], planToRead: [] };

        profile.bio ||= "No bio available.";
        profile.booksRead ||= [];
        profile.planToRead ||= [];

        const reviews = await Review.find({ userID: userId })
            .populate("olid", "title") 
            .lean();
        const reviewCount = reviews.length;

        res.render("profile", { 
            user, 
            profile: {
                bio: profile.bio,
                booksRead: profile.booksRead || [],
                planToRead: profile.planToRead || []
            }, 
            reviews, 
            reviewCount 
        });        

    } catch (error) {
        console.error("Error fetching profile data:", error);
        res.status(500).send("Error loading profile");
    }
};

exports.editProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const profile = await Profile.findOne({ user: userId });

        if (!profile) {
            return res.status(403).send("Unauthorized: Cannot edit this profile.");
        }

        profile.bio = req.body.bio || profile.bio;
        await profile.save();

        res.redirect(`/profile/${userId}`);
    } catch (error) {
        console.error("Error updating profile:", error);
        res.status(500).send("Error updating profile.");
    }
};

