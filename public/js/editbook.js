document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    const coverPhotoInput = document.getElementById("cover_photo");
    const titleInput = document.getElementById("title");
    const authorInput = document.getElementById("author");
    const summaryInput = document.getElementById("summary");
    const publishDateInput = document.getElementById("publish_date");
    const publisherInput = document.getElementById("publisher");
    
    coverPhotoInput.addEventListener("change", (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                let existingPreview = document.getElementById("cover-preview");
                if (!existingPreview) {
                    existingPreview = document.createElement("img");
                    existingPreview.id = "cover-preview";
                    existingPreview.style.maxWidth = "200px";
                    existingPreview.style.marginTop = "10px";
                    coverPhotoInput.insertAdjacentElement("afterend", existingPreview);
                }
                existingPreview.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    form.addEventListener("submit", (event) => {
        if (!titleInput.value.trim() || !authorInput.value.trim() || !summaryInput.value.trim() || !publishDateInput.value || !publisherInput.value.trim()) {
            alert("Please fill in all required fields before submitting.");
            event.preventDefault();
            return;
        }

        const confirmSubmission = confirm("Update this book's information?");
        if (!confirmSubmission) {
            event.preventDefault();
        }
    });
});
