const reviewList = document.getElementById("reviews");
const submitButton = document.getElementById("submit-btn");
const form = document.getElementById("review-form");

function displayComments(reviews) {
    const isAdmin = document.getElementById("isAdminData").value;
    const userID = document.getElementById("userIDData").value;
    const olid = document.getElementById("olid").textContent;
    console.log("Updating reviews:", reviews);
    console.log(userID);

    reviewList.innerHTML = "";
    const userReview = reviews.find(review => review.userID === userID && review.olid === olid);
    const reviewContent = document.getElementById("user-review");
    const userRating = document.getElementById("user-rating");

    if (userReview) {
        reviewContent.value = userReview.content;
        userRating.value = userReview.userScore;
        submitButton.innerText = "Update Review";  
        submitButton.dataset.reviewId = userReview._id;  
    }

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
        usernameSpan.innerHTML = `<b>${review.username}</b>`;

        // Review text
        let reviewParagraph = document.createElement("p");
        reviewParagraph.classList.add("paragraph");
        reviewParagraph.innerHTML = `<b>${review.userScore}</b> - ${review.content}`;

        reviewContent.appendChild(usernameSpan);
        reviewContent.appendChild(reviewParagraph);
        reviewDiv.appendChild(profileImg);
        reviewDiv.appendChild(reviewContent);

        // Admin delete button
        if (isAdmin || review.userID == userID) {
            let deleteBtn = document.createElement("button");
            deleteBtn.innerText = "Delete";
            deleteBtn.classList.add("delete-btn");

            deleteBtn.addEventListener("click", async () => {
                console.log("Deleting Review with ID:", review._id);
                const res = await fetch(`/reviews/${review._id}`, { method: "DELETE" });
                
                if (res.ok) {
                    console.log("Review deleted successfully!");
                    submitButton.removeAttribute("data-reviewId");
                    reviewDiv.remove();
                    await loadComments();
                } else {
                    console.error("Failed to delete review.");
                }
            });

            reviewDiv.appendChild(deleteBtn);
        }

        reviewList.appendChild(reviewDiv);
    });

    console.log("DOM updated with new reviews.");
}

document.addEventListener("DOMContentLoaded", () => {
    const olid = document.getElementById("olid").textContent;

    async function loadComments() {
        console.log("Fetching reviews for", olid);
        const res = await fetch(`/reviews/${olid}`);
        const reviews = await res.json();
        displayComments(reviews);
    }

    loadComments();

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        console.log("Form submitted");

        const content = document.getElementById("user-review").value;
        const userScore = document.getElementById("user-rating").value;
        const reviewId = submitButton.dataset.reviewId; 
        const olid = document.getElementById("olid").textContent;

        if (reviewId) {
            console.log("Editing review with ID:", reviewId);
            const res = await fetch(`/reviews/${reviewId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ content, userScore })
            });

            if (res.ok) {
                alert("Review updated successfully!");
                submitButton.innerText = "Submit Review";  
                submitButton.removeAttribute("data-reviewId");  
                await loadComments();
            } else {
                console.error("Failed to update review.");
            }
        } else {
            console.log("Submitting new review");
            const res = await fetch("/reviews/reviews", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ olid, content, userScore })
            });

            if (res.ok) {
                alert("Review submitted successfully!");
                await loadComments();
            } else {
                console.error("Failed to submit review.");
            }
        }

        // Reset the form after submission or edit
        document.getElementById("user-review").value = "";
        document.getElementById("user-rating").value = "";
        submitButton.innerText = "Submit Review"; 
    });

    document.getElementById("delete-book").addEventListener("click", async () => {
        const confirmDelete = confirm("Are you sure you want to delete this book and all its reviews?");
        if (!confirmDelete) return;

        try {
            const res = await fetch(`/${olid}`, { method: "DELETE" });
            if (res.ok) {
                alert("Book and its reviews deleted successfully!");
                window.location.href = "/";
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
