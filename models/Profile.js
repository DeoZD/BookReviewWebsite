const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    bio: { type: String, default: " ", maxlength: 500 },
    planToRead: [{ type: mongoose.Schema.Types.ObjectId, ref: "Book", default: [] }]
}, { timestamps: true });

const Profile = mongoose.model("Profile", profileSchema);

module.exports = Profile;
