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
    const olid = document.getElementById("olid").value;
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

    form.addEventListener("submit", async (e) => {
        e.preventDefault(); 
        console.log("form submitted");
        
        const userID = "admin_master";
        const userScore =  document.getElementById("user-rating").value;
        const content = document.getElementById("user-review").value;

        const res = await fetch("/reviews", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ olid, userID, content, userScore})
        });

        if (res.ok) {
            document.getElementById("submit-btn").setAttribute("disabled", "true");
            document.getElementById("user-review").value="";
            document.getElementById("user-rating").value="";
            
        } else {
            console.error("Failed to submit review.");
        }

        await loadComments();

    });

    loadComments();
});
