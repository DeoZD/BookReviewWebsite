const Book = require("../models/Book");
const User = require("../models/User");

exports.explorepageController = async (req, res) => {
  try {
    const books = await Book.find();

    res.render("ExplorePage", { userID: req.session.userID, books });
  } catch (error) {
    res.send("Error loading explore page");
  }
};
