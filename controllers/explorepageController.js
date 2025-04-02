const Book = require("../models/Book");
const User = require("../models/User");

exports.explorepageController = async (req, res) => {
  try {
    const userID = req.session.userID || null;

    const books = await Book.find();

    res.render("ExplorePage", { userID, books });
  } catch (error) {
    res.send("Error loading explore page");
  }
};
