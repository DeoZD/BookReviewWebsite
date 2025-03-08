//define bookpage database
//data> description > value:
//data > title, authors[author:[Object]]
//data >

const mongoose = require('mongoose');


const bookSchema = new mongoose.Schema({
    title: String,
    authors: String,
    summary: String,
    score: Number,
    publisher: String,
    publishDate: String,
    coverID: Number
})

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;