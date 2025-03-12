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

            const data = await response.text();

            if (data.includes("/profile?id=")) {
                window.location.href = data;
            } else {
                alert(data);
            }
        });
    }

    if (signUpBtn) {
        signUpBtn.addEventListener("click", async function(event) {
            event.preventDefault(); 

            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;

            const response = await fetch("/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            const data = await response.text();

            if (data.includes("/profile?id=")) {
                window.location.href = data;
            } else {
                alert(data);
            }
        });
    }
});
