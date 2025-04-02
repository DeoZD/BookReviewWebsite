const port = 3000;
const express = require('express');
const app = express();
const connectDB = require('./config/database');
const session = require("express-session");
const passport = require("passport");

require("./models/User");
require("./models/Profile");
require("./models/Book");

require('dotenv').config();
connectDB();

app.use(express.static("public"));
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    session({
    secret: process.env.SESSION_SECRET,
    saveUninitialized: false,
    resave: false,
    cookie: { secure: false }
})
);  

const homeRoutes = require('./routes/homepageRoute')
app.use('/', homeRoutes)

const adminRoutes = require("./routes/adminpageRoute");
app.use("/admin", adminRoutes);

const exploreRoutes = require("./routes/explorepageRoute");
app.use("/explorepage", exploreRoutes);

const bookRoutes = require('./routes/bookpageRoute')
app.use('/', bookRoutes)

app.use("/bookpage", require("./routes/bookpageRoute"));

const reviewRoutes = require("./routes/reviewRoute");
app.use("/reviews", reviewRoutes)

const loginpageRoutes = require("./routes/loginpageRoute");
app.use("/loginpage", loginpageRoutes);

const signuppageRoutes = require("./routes/signuppageRoute");
app.use("/signuppage", signuppageRoutes);

const loginRoutes = require("./routes/passwordRoute");
app.use("/", loginRoutes);

const signupRoutes = require("./routes/passwordRoute");
app.use("/", signupRoutes);

const logoutRoutes = require("./routes/passwordRoute");
app.use("/", logoutRoutes);

const profileRoutes = require("./routes/profileRoute");
app.use("/profile", profileRoutes);


const server =  app.listen(port,() => {
    console.log(`listening to port ${port}`);
});
