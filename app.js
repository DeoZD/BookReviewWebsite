const port = 3000;
const express = require('express');
const app = express();
const connectDB = require('./config/database'); 
const reviewRoutes = require("./routes/reviewRoute");
require("./models/User");


require('dotenv').config();

connectDB();

app.use(express.static("public"));
app.set('view engine', 'ejs');
app.use(express.json());
app.use("/reviews", reviewRoutes);

const bookRoutes = require('./routes/bookpageRoute')
app.use('/', bookRoutes)


const server =  app.listen(port,() => {
console.log(`listening to port ${port}`);
});