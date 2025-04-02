const addBookButton = document.getElementById("add-book-button");
const addBookDialog = document.getElementById("add-book-dialog");
const addBookForm = document.getElementById("add-book-form");
const searchOlidButton = document.getElementById("search-olid-button");

addBookButton.addEventListener("click", () => {
  addBookDialog.showModal();
});

searchOlidButton.addEventListener("click", async () => {
  const olid = document.getElementById("olid-input").value;
  const errorMessage = document.getElementById("error-message");
  const response = await fetch(`https://openlibrary.org/works/${olid}.json`);

  const data = await response.json();

  if (response.ok) {
    errorMessage.textContent = "";

    document.getElementById("title-input").value = data.title;
    document.getElementById("summary-input").value = data.description
      ? data.description.value
      : "";
    document.getElementById("date-input").value = data.created.value
      ? new Date(data.created.value).toISOString().split("T")[0]
      : "";
    document.getElementById(
      "cover-input"
    ).value = `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg`;
  } else {
    errorMessage.textContent = "Book not found";
  }

  const authors = [];

  if (data.authors) {
    const authorQueries = data.authors.map((author) =>
      author.author.key.split("/").pop()
    );

    const authorsResponse = await Promise.all(
      authorQueries.map((query) =>
        fetch(
          `https://openlibrary.org/authors/${encodeURIComponent(query)}.json`
        )
      )
    );

    const authorData = await Promise.all(
      authorsResponse.map((response) => response.json())
    );

    authorData.forEach((author) => {
      authors.push(author.name);
    });
  }

  if (authors.length > 0) {
    document.getElementById("author-input").value = authors.join(", ");
  }
});

addBookForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(addBookForm);
  const formDataJson = Object.fromEntries(formData.entries());

  const url = window.location.hostname === "localhost"
    ? `http://localhost:3000/admin/books`
    : `https://betterbookd.onrender.com/admin/books`;
  
  fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formDataJson),
  })
    .then((response) => response.json())
    .then((data) => {
      addBookDialog.close();
      location.reload();
    })
    .catch((error) => {
      console.error("Error adding book:", error);
    });
});

document.addEventListener("DOMContentLoaded", () => {
  const bookList = document.getElementById("bookList");

  bookList.addEventListener("click", (event) => {
    if (event.target.id === "remove-dialog-button") {
      const removeDialog = event.target.nextElementSibling;
      removeDialog.showModal();

      const bookId = event.target.getAttribute("data-book-id");
      const confirmRemoveButton = removeDialog.querySelector(
        "#confirm-remove-button"
      );
      const cancelRemoveButton = removeDialog.querySelector(
        "#cancel-remove-button"
      );

      confirmRemoveButton.onclick = async () => {
        try {
          const url = window.location.hostname === "localhost"
            ? `http://localhost:3000/admin/books/${bookId}`
            : `https://betterbookd.onrender.com/admin/books/${bookId}`;
          
          const response = await fetch(url, {
              method: "DELETE",
            }
          );

          if (response.ok) {
            event.target.closest(".book-item").remove();
            removeDialog.close();
          } else {
            console.error("Failed to remove book");
          }
        } catch (error) {
          console.error("Error:", error);
        }
      };

      cancelRemoveButton.onclick = () => {
        removeDialog.close();
      };
    }
  });
});
