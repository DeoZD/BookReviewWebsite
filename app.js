const port = 3000;
const express = require('express');
const app = express();
const connectDB = require('./config/database');

require("./models/User");
require("./models/Profile");
require("./models/Book");

require('dotenv').config();
connectDB();

app.use(express.static("public"));
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const homeRoutes = require('./routes/homepageRoute')
app.use('/', homeRoutes)

const adminRoutes = require("./routes/adminpageRoute");
app.use("/admin", adminRoutes);

const exploreRoutes = require("./routes/explorepageRoute");
app.use("/explorepage", exploreRoutes);

const bookRoutes = require('./routes/bookpageRoute')
app.use('/', bookRoutes)

const reviewRoutes = require("./routes/reviewRoute");
app.use("/reviews", reviewRoutes)

const loginRoutes = require("./routes/loginpageRoute");
app.use("/login", loginRoutes);

const signupRoutes = require("./routes/signuppageRoute");
app.use("/signup", signupRoutes);

const profileRoutes = require("./routes/profileRoute");
app.use("/profile", profileRoutes);

const server =  app.listen(port,() => {
    console.log(`listening to port ${port}`);
});
