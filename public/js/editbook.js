document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    
    form.addEventListener("submit", async (event) => {
        
        event.preventDefault(); 

        form.addEventListener("submit", async (event) => {
            event.preventDefault(); 

            const olid = document.getElementById("olid").value;
            console.log(olid + ": new info submitted")
            const updatedBook = {
                title: document.getElementById("title").value,
                author: document.getElementById("author").value,
                summary: document.getElementById("summary").value,
                publish_date: document.getElementById("publish_date").value,
                publisher: document.getElementById("publisher").value,
                cover_photo: document.getElementById("cover_photo").value
                
            };

        
            const confirmSubmission = confirm("Update this book's information?");
            if (!confirmSubmission) {
            event.preventDefault();
        }

        const response = await fetch(`/update-book/${olid}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedBook)
        });

        });
    });

});
