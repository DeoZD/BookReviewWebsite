const reviewList = document.getElementById("reviews");
function displayComments(reviews) {
    console.log("Updating comments:", reviews);

    reviewList.innerHTML = "";

    reviews.forEach(review => {
        let reviewDiv = document.createElement("div");
        reviewDiv.classList.add("user-review");

        // Profile image
        let profileImg = document.createElement("img");
        profileImg.src = review.profilePic || "/assets/user.png";  
        profileImg.alt = "User Profile";
        profileImg.classList.add("profile-pic");

        // Review content container
        let reviewContent = document.createElement("div");
        reviewContent.classList.add("review-content");

        // Username + User ID
        let usernameSpan = document.createElement("span");
        usernameSpan.classList.add("username");
        usernameSpan.innerHTML = `<b>${review.username} (@${review.userID})</b>`;

        // Review text
        let reviewParagraph = document.createElement("p");
        reviewParagraph.classList.add("paragraph");
        reviewParagraph.innerHTML = `<b>${review.userScore}</b> - ${review.content}`;

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click", async () => {
            console.log("Deleting Review with ID:", review._id);
            const res = await fetch(`/reviews/${review._id}`, { method: "DELETE" });
            
            if (res.ok) {
                console.log("Review deleted successfully!");
                reviewDiv.remove(); 
            } else {
                console.error("Failed to delete review.");
            }
        });
        

        // Append elements
        reviewContent.appendChild(usernameSpan);
        reviewContent.appendChild(reviewParagraph);
        reviewDiv.appendChild(profileImg);
        reviewDiv.appendChild(reviewContent);
        reviewDiv.appendChild(deleteBtn);
        reviewList.appendChild(reviewDiv);
    });

    console.log("DOM updated with new reviews.");
}




document.addEventListener("DOMContentLoaded", () => {
    //console.log("Review script loaded and running!");
    const olid =  document.getElementById("olid").textContent
    const reviewList = document.getElementById("reviews");
    const form = document.getElementById("review-form");
    
    
    console.log(form);
    async function loadComments() {
        console.log("Fetching reviews for", olid);
        const res = await fetch(`/reviews/${olid}`);
        const reviews = await res.json();
        reviewList.innerHTML = ""; 
        displayComments(reviews); 
    }
    loadComments();

    form.addEventListener("submit", async (e) => {
        e.preventDefault(); 
        console.log("form submitted");
        console.log(olid);
        
        const userID = "admin_master";
        const userScore =  document.getElementById("user-rating").value;
        const content = document.getElementById("user-review").value;
        
        console.log("Submitting review:", { olid, userID, content, userScore });


        const res = await fetch("/reviews/reviews", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ olid, userID, content, userScore})
        });

        if (res.ok) {
            document.getElementById("user-review").value="";
            document.getElementById("user-rating").value="";
            
        } else {
            console.error("Failed to submit review.");
        }

        await loadComments();

    });

    document.getElementById("delete-book").addEventListener("click", async () => {
        const confirmDelete = confirm("Are you sure you want to delete this book and all its reviews?");
        if (!confirmDelete) return;
    
        try {
            const res = await fetch(`/${olid}`, { method: "DELETE" });
    
            if (res.ok) {
                alert("Book and its reviews deleted successfully!");
                window.location.href = "/"

            } else {
                alert("Failed to delete book.");
            }
        } catch (error) {
            console.error("Error deleting book:", error);
        }
    });
    

    saveButton.addEventListener("click", async () => {
        const updatedBook = {
            olid: document.getElementById("olid").textContent.trim(),
            title: document.getElementById("title").textContent.trim(),
            authors: document.getElementById("author").textContent.trim(),
            summary: document.getElementById("summary").textContent.trim(),
            publishDate: document.getElementById("publish_date").textContent.trim(),
            publisher: document.getElementById("publisher").textContent.trim(),
            coverPath: document.getElementById("book-cover").src
        };
    
        console.log("Saving updated book:", updatedBook);
        const olid = updatedBook.olid;
        try {
            const res = await fetch(`/update-book/${olid}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedBook)
            });
    
            if (res.ok) {
                alert("Book updated successfully!");
            } else {
                console.error("Failed to update book");
            }
        } catch (error) {
            console.error("Error updating book:", error);
        }
    });
    
            

  
});
