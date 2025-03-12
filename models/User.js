const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    userID: { type: String, auto: true },
    email: { type: String, required: true, unique: true },
    isAdmin: { type: Boolean, default: false },
    profilePic: {type: String, default: "/assets/user.png"}
});

const User = mongoose.model("User", userSchema);

module.exports = User;
