class book {
    constructor(title, author, coverLink){
        this.title = title;
        this.author = author;
        this.coverLink = coverLink;
    }

    getTitle(){
        return this.title;
    }

    getAuthor(){
        return this.author;
    }

    getCoverLink(){
        return this.coverLink;
    }

}

let booksArray = [
    new book("Harry Potter and The Philosopher's Stone", "J.K. Rowling", "assets/harry-potter-and-the-philosopher_s-stone.webp"),
    new book("The Hobbit", "J.R.R Tolkien", "assets/the-hobbit.webp"),
    new book("The Great Gatsby", "F. Scott-Fitzgerald", "assets/the-great-gatsby.webp"),
    new book("The Catcher in the Rye", "J.D. Salinger", "assets/the-catcher-in-the-rye.webp"),
    new book("To Kill a Mockingbird", "Harper Lee", "assets/to-kill-a-mockingbird.png"),
    new book("The Grey Wolf", "Louise Penny", "assets/the-grey-wolf.jpg")
];

function displayBookList(){
    let bookDiv = document.getElementById("RecommendedBooks");
    let id = 1;

    booksArray.forEach(book => {
        let newBook = document.createElement("div");
        newBook.className = "book";

        let bookpage = document.createElement("a")
        bookpage.href = "bookpage.html?id=" + id;
        
        let cover = document.createElement("img");
        cover.src = book.getCoverLink();
        cover.alt = book.getTitle();

        bookpage.appendChild(cover);

        let title = document.createElement("p");
        title.textContent = book.getTitle();

        newBook.append(bookpage);
        newBook.append(title);

        bookDiv.appendChild(newBook);    
        id++;
    });
   
}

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
}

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

document.getElementById("searchInput").addEventListener("keyup", searchBooks);
