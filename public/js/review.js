console.log("✅ review.js loaded!");

document.addEventListener("DOMContentLoaded", () => {
    console.log("Review script loaded and running!");
    const olid = document.getElementById("olid").value;
    const reviewList = document.getElementById("reviews");
    const form = document.getElementById("review-form");
    console.log(document.getElementById("olid").value); 

    async function loadComments() {
        console.log("Fetching reviews for", olid);
        const res = await fetch(`/reviews/${olid}`);
        const reviews = await res.json();
        reviewList.innerHTML = "";  // Clear previous reviews

        reviews.forEach(review => {
            // Create review div
            let reviewDiv = document.createElement("div");
            reviewDiv.classList.add("user-review");

            // Profile image
            let profileImg = document.createElement("img");
            profileImg.src = "/assets/profile-pic-1.png";  
            profileImg.alt = "User Profile";
            profileImg.classList.add("profile-pic");

            // Review content container
            let reviewContent = document.createElement("div");
            reviewContent.classList.add("review-content");

            // Username span
            let usernameSpan = document.createElement("span");
            usernameSpan.classList.add("username");
            usernameSpan.innerHTML = review.username + " " + review.userID || "Unknown User";

            // Review text
            let reviewParagraph = document.createElement("p");
            reviewParagraph.classList.add("paragraph");
            reviewParagraph.innerHTML = `<b>${review.userScore}</b> - ${review.content}`;

            // Append elements
            reviewContent.appendChild(usernameSpan);
            reviewContent.appendChild(reviewParagraph);
            reviewDiv.appendChild(profileImg);
            reviewDiv.appendChild(reviewContent);
            reviewList.appendChild(reviewDiv);  // Fixed appending to correct section
        });

        // Reset form fields
        if (document.getElementById("user-review")) {
            document.getElementById("user-review").value = "";
        }
        if (document.getElementById("user-rating")) {
            document.getElementById("user-rating").value = "";
        }
        if (document.getElementById("submit-btn")) {
            document.getElementById("submit-btn").setAttribute("disabled", "true");
        }
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault(); 
        console.log("form-submitted")
        const userId = document.getElementById("userId").value;
        const userScore = document.getElementById("user-rating").value;
        const content = document.getElementById("user-review").value;

        const res = await fetch("/reviews", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ olid, userId, userScore, content })
        });

        if (res.ok) {
            document.getElementById("user-review").value = "";
            document.getElementById("user-rating").value = "";
            document.getElementById("submit-btn").setAttribute("disabled", "true");

            loadComments();  
        } else {
            console.error("Failed to submit review.");
        }
    });

    loadComments();
});
