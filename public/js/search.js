let booksData = [];

document.addEventListener("DOMContentLoaded", () => {
  const bookItems = document.querySelectorAll(".book-card");
  booksData = Array.from(bookItems).map((item) => {
    const title = item.querySelector("h3").textContent;
    const coverPath = item
      .querySelector("img")
      .src.match(/\/b\/id\/(\d+)-M.jpg/)[1];
    const _id = item.querySelector("a").href.split("id=")[1];
    return { title, coverPath, _id };
  });
});

document.getElementById("searchButton").addEventListener("click", () => {
  const searchInput = document
    .getElementById("searchInput")
    .value.toLowerCase();

  const filteredBooks = booksData.filter((book) => {
    const matchesSearch = book.title.toLowerCase().includes(searchInput);
    return matchesSearch;
  });

  displayBooks(filteredBooks);
});

function displayBooks(books) {
  const bookList = document.getElementById("bookList");
  bookList.innerHTML = "";

  books.forEach((book) => {
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");

    const link = document.createElement("a");
    link.href = `/bookpage?id=${book._id}`;

    const cover = document.createElement("img");
    cover.src = `https://covers.openlibrary.org/b/id/${book.coverPath}-M.jpg`;
    cover.alt = `${book.title} Cover`;

    const title = document.createElement("h3");
    title.textContent = book.title;

    link.appendChild(cover);
    link.appendChild(title);
    bookCard.appendChild(link);

    bookList.appendChild(bookCard);
  });
}
