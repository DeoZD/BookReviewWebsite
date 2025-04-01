document.addEventListener("DOMContentLoaded", () => {
    const loginBtn = document.getElementById("loginBtn");
    const signUpBtn = document.getElementById("signUpBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    if (loginBtn) {
        loginBtn.addEventListener("click", async function(event) {
            event.preventDefault(); 
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;

            const response = await fetch("/postlogin", {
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

    if (logoutBtn) {
        logoutBtn.addEventListener("click", async function(event) {
            event.preventDefault();  // Prevent the default button behavior
            console.log("logging out...")
            try {
                const response = await fetch("/logout", {
                    method: "GET",
                });

                if (response.ok) {
                    // Redirect to homepage or login page after successful logout
                    window.location.href = "/";  // Or you can redirect to the login page
                } else {
                    alert("Failed to log out.");
                }
            } catch (error) {
                console.error("Error logging out:", error);
            }
        });
    }
});
