const Book = require("../models/Book");

exports.explorepageController = async (req, res) => {
  try {
    const books = await Book.find();

    res.render("ExplorePage", { books });
  } catch (error) {
    res.send("Error loading explore page");
  }
};
