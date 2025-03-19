const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    olid: { type: String, ref: "Book", required: true},
    userID: { type: String, ref: "User", required: true},
    username: { type: String, ref: "User", required: true},
    profilePic: { type: String, default: "/assets/user.png" },
    content: { type: String, required: true },
    userScore: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Review", reviewSchema);
