const port = 5000;
const express = require('express');
const app = express();
const connectDB = require('./config/database'); // Import database connection
require('dotenv').config();

connectDB();

app.use(express.static('styles'));
app.set('view engine', 'ejs');

const bookRoutes = require('./routes/bookpageRoute')
app.use('/', bookRoutes)


const server =  app.listen(port,() => {
console.log(`listening to port ${port}`);
});