const User = require('../models/User');
const Profile = require('../models/Profile');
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

        console.log("New User:", newUser); 

        const objectID = newUser._id;
        const newUserID = objectID.toString();

        const newProfile = new Profile({ user: objectID });
        await newProfile.save();
        const profileURL = '/profile/' + newUserID;

        req.session.userID = objectID;

        res.json({ message: "Signup successful.", redirectURL: profileURL });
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

        console.log("Logging in...")
        req.session.userID = user._id;
        req.session.role = user.role;
        req.session.username = user.username;
        req.session.isAuthenticated = true;
 
        res.json({ redirectURL: `/profile/${user._id}`, userID: user._id, isAuthenticated: true, });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Error logging in." });
    }
};

exports.logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send('Error destroying session');
        }
        res.clearCookie('connect.sid');
        res.redirect('/loginpage');
    });
};