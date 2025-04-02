const User = require('../models/User');
const Password = require('../models/Password');
const Profile = require('../models/Profile');
const mongoose = require('mongoose');
const bcrypt = require("bcryptjs"); 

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

        const newUser = new User({ username: username, password: password, email: email });
        await newUser.save();

        const objectID = newUser._id;
        const userID = objectID.toString();

        console.log("user id is " + userID)

        const newProfile = new Profile({ user: objectID });
        await newProfile.save();

        res.json({ message: "Signup successful.", redirectURL: `/profile/${userID}` });
    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ message: "Error signing up." });
    }
};

exports.login = (req, res) => {
    res.render("LoginPage"); 
};

exports.postlogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Please fill out all fields." });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.json({ message: "Account not found." });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Wrong Password" });
        }

       console.log("logging in")
        req.session.userID = user._id;
        req.session.username = user.username;
        req.session.isAuthenticated = true;
        req.session.isAdmin = user.isAdmin;
        res.json({ redirectURL: `/profile/${user._id}`, userID: user._id, isAuthenticated: true, });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Error logging in." });
    }
};

exports.logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error("Error logging out:", err);
            return res.status(500).json({ message: "Error logging out" });
        }
        res.clearCookie("connect.sid"); 
        res.redirect("/login"); 
    });
};
