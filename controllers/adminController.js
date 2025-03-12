const Book = require("../models/Book");

exports.adminController = async (req, res) => {
  try {
    const books = await Book.find();

    res.render("admin/ExplorePage", { books });
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).send("Error loading books");
  }
};

exports.bookFormController = async (req, res) => {
  try {
    const data = req.body;

    await Book.create({
      olid: data.olid,
      coverPath: data.coverPath,
      title: data.title,
      authors: data.authors,
      summary: data.summary,
      score: Number(data.score) || 0,
      publisher: data.publisher,
      publishDate: data.publishDate,
      coverPath: data.coverPath,
    });

    res.json({ message: "Book added successfully" });
  } catch (error) {
    console.error("Error loading book form:", error);
    res.status(500).send("Error loading book form");
  }
};

exports.bookRemoveController = async (req, res) => {
  try {
    const { id } = req.params;

    await Book.findByIdAndDelete(id);

    res.json({ message: "Book removed successfully" });
  } catch (error) {
    console.error("Error removing book:", error);
    res.status(500).send("Error removing book");
  }
};
