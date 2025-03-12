let booksData = [];

document.addEventListener("DOMContentLoaded", () => {
  const bookItems = document.querySelectorAll(".book-item");
  booksData = Array.from(bookItems).map((item) => {
    const title = item.querySelector(".title").textContent;
    const coverPath = item
      .querySelector(".cover")
      .src.match(/\/b\/id\/(\d+)-M.jpg/)[1];
    const _id = item.querySelector(".btn-remove").getAttribute("data-book-id");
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
    const bookItem = document.createElement("div");
    bookItem.classList.add("book-item");

    const details = document.createElement("div");
    details.classList.add("details");

    const cover = document.createElement("img");
    cover.src = `https://covers.openlibrary.org/b/id/${book.coverPath}-M.jpg`;
    cover.alt = `${book.title} Cover`;
    cover.classList.add("cover");

    const title = document.createElement("h2");
    title.classList.add("title");
    title.textContent = book.title;

    details.appendChild(cover);
    details.appendChild(title);

    const removeButton = document.createElement("button");
    removeButton.classList.add("btn-remove");
    removeButton.setAttribute("data-book-id", book._id);
    removeButton.textContent = "Remove";

    bookItem.appendChild(details);
    bookItem.appendChild(removeButton);

    bookList.appendChild(bookItem);
  });
}
