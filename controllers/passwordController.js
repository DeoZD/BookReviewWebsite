const User = require('../models/User');
const Password = require('../models/Password');
const mongoose = require('mongoose');

exports.signup = async (req, res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.send("Email already in use.");
        }
        
        const userID = new mongoose.Types.ObjectId().toString();

        const newUser = new User({ userID, email });
        await newUser.save();

        const newPassword = new Password({ userID, password });
        await newPassword.save();

        res.send("Signup successful.");
    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).send("Error signing up.");
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.send("Account not found.");
        }

        const userPassword = await Password.findOne({ userID: user.userID });

        if (!userPassword) {
            return res.send("User not found.");
        }

        if (userPassword.password === password) {
            res.redirect(`/profile?id=${user.userID}`);
        } else {
            res.send("Incorrect password.");
        }
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).send("Error logging in.");
    }
};
