const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
<<<<<<< HEAD
    bookID: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    userID: { type: String, required: true }, 
    username: { type: String, required: true },
=======
    olid: { type: String, ref: "Book", required: true},
    userID: { type: String, ref: "User", required: true},
    username: { type: String, ref: "User", required: true},
>>>>>>> parent of 4089319 (use id instead of olid)
    profilePic: { type: String, default: "/assets/user.png" },
    content: { type: String, required: true },
    userScore: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Review", reviewSchema);
