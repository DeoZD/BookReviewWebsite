const addBookButton = document.getElementById("add-book-button");
const addBookDialog = document.getElementById("add-book-dialog");
const addBookForm = document.getElementById("add-book-form");

addBookButton.addEventListener("click", () => {
  addBookDialog.showModal();
});

addBookForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(addBookForm);
  const formDataJson = Object.fromEntries(formData.entries());

  fetch("http://localhost:3000/admin/books", {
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

  bookList.addEventListener("click", async (event) => {
    if (event.target.classList.contains("btn-remove")) {
      const bookId = event.target.getAttribute("data-book-id");
      try {
        const response = await fetch(
          `http://localhost:3000/admin/books/${bookId}`,
          {
            method: "DELETE",
          }
        );

        if (response.ok) {
          event.target.closest(".book-item").remove();
        } else {
          console.error("Failed to remove book");
        }
      } catch (error) {
        console.error("Error:", error);
      }
    }
  });
});
