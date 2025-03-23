const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  olid: String,
  title: String,
  authors: String,
  summary: String,
  score: {
    type: Number,
    default: 0,
  },
  publisher: String,
  publishDate: String,
  coverPath: String,
});

const Book = mongoose.model("Book", bookSchema);
module.exports = Book;
