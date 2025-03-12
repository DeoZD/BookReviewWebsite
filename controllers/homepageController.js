// NOT USED IN HOMEPAGE BUT I JUST SAVED IN CASE NEEDED
function searchBooks() {
    let searchInput = document.getElementById("searchInput").value.toLowerCase().trim();
    let books = document.querySelectorAll(".book-card");
    let bookList = document.getElementById("bookList");

    let hasResults = false;

    books.forEach(book => {
        let title = book.querySelector(".title").textContent.toLowerCase(); 
        if (title.includes(searchInput)) {
            book.style.display = "block"; 
            hasResults = true;
        } else {
            book.style.display = "none";
        }
    });


    let noResultsMessage = document.getElementById("noResultsMessage");
    if (noResultsMessage) {
        noResultsMessage.remove();
    }

    if (!hasResults) {
        let message = document.createElement("p");
        message.textContent = "No books found.";
        message.id = "noResultsMessage";
        message.className = "no-results";

        bookList.appendChild(message);
    }
}

// document.getElementById("searchInput").addEventListener("keyup", searchBooks);
// NEW STUFF STARTS HERE

const Book = require('../models/Book');

exports.getRandomBooks = async (req, res) => {
    try {
        let recommendedBooks;
        let isValid = false;
    
        while (!isValid){
            recommendedBooks = await Book.aggregate([{ $sample: { size: 4 } }]); 
            isValid = recommendedBooks.every(book => book.coverID >= 0);
        }

        if (isValid){
            res.render('HomePage', { recommendedBooks }); 
            console.log(recommendedBooks)
        }
        else{
            console.error("Error fetching random books:", error);
            res.status(500).send("Error loading random books");
        }
    } 
    catch (error) {
        console.error("Error fetching random books:", error);
        res.status(500).send("Error loading random books");
    }
};
