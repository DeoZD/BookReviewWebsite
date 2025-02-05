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

    booksArray.forEach(book => {
        let newBook = document.createElement("div");
        newBook.className = "book";
        
        let cover = document.createElement("img");
        cover.src = book.getCoverLink();

        let title = document.createElement("p");
        title.textContent = book.getTitle();

        newBook.append(cover);
        newBook.append(title);

        bookDiv.appendChild(newBook);    
    });
   
}