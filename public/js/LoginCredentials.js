document.addEventListener("DOMContentLoaded", () => {
    const loginBtn = document.getElementById("loginBtn");
    const signUpBtn = document.getElementById("signUpBtn");

    if (loginBtn) {
        loginBtn.addEventListener("click", async function(event) {
            event.preventDefault(); 

            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;

            const response = await fetch("/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (data.redirectURL) {
                window.location.href = data.redirectURL;
            } else {
                alert(data.message);
            }
        });
    }

    if (signUpBtn) {
        signUpBtn.addEventListener("click", async function(event) {
            event.preventDefault(); 

            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;
            const username = document.getElementById("username").value;

            const response = await fetch("/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password, username})
            });

            const data = await response.json();

            if (data.redirectURL) {
                window.location.href = data.redirectURL;
            } else {
                alert(data.message);
            }
        });
    }
});
