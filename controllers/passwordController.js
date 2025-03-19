const User = require('../models/User');
const Password = require('../models/Password');
const Profile = require('../models/Profile');
const mongoose = require('mongoose');

exports.signup = async (req, res) => {
    try {
        const { email, password, username } = req.body;

        if (!email || !password || !username) {
            return res.status(400).json({ message: "Please fill out all fields." });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.json({ message: "Email already in use." });
        }

        const newUser = new User({ username: username, email: email });
        await newUser.save();

        const objectID = newUser._id;
        const userID = objectID.toString();

        console.log("user id is " + userID)


        const newPassword = new Password({ userID: userID, password: password });
        await newPassword.save();

        const newProfile = new Profile({ user: objectID });
        await newProfile.save();

        res.json({ message: "Signup successful.", redirectURL: `/profile/${userID}` });
    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ message: "Error signing up." });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Please fill out all fields." });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.json({ message: "Account not found." });
        }

        const userPassword = await Password.findOne({ userID: user.userID });

        if (!userPassword) {
            return res.json({ message: "User not found." });
        }

        if (userPassword.password === password) {
            res.json({ redirectURL: `/profile/${user._id}`, userID: user._id });
        } else {
            res.json({ message: "Incorrect password." });
        }
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Error logging in." });
    }
};
