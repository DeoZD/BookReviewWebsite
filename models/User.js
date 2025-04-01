const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
    userID: { type: String, default: uuidv4, unique: true }, 
    username: { type: String, required: true, unique: true, trim: true },
    email: { 
        type: String, 
        required: true, 
        unique: true, 
        lowercase: true, 
        match: [/^\S+@\S+\.\S+$/, "Invalid email format"] 
    },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" }, 
    profilePic: { type: String, default: "/assets/user.png" },
}, { timestamps: true })

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

const User = mongoose.model("User", userSchema);

module.exports = User;
