const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    bio: { type: String, default: " " },
    booksRead: [{ type: mongoose.Schema.Types.ObjectId, ref: "Book", default: [] }],
    planToRead: [{ type: mongoose.Schema.Types.ObjectId, ref: "Book", default: [] }]
});

const Profile = mongoose.model("Profile", profileSchema);

module.exports = Profile;
