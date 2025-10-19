// BASE URL for backend API
const BASE_URL = "http://localhost:8080/api/auth";

// =================== USER LOGIN ===================
const userLoginForm = document.getElementById("userLoginForm");
if (userLoginForm) {
    userLoginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("userEmail").value;
        const password = document.getElementById("userPassword").value;

        try {
            // Call backend login API
            const response = await fetch(`${BASE_URL}/login?email=${email}&password=${password}`, {
                method: "POST"
            });

            const result = await response.text();

            if (result.includes("first login")) {
                // Save email in localStorage for reset-password page
                localStorage.setItem("resetEmail", email);
                window.location.href = "reset-password.html";
            } else if (result.includes("successfully")) {
                // Successful login, redirect to user home
                localStorage.setItem("userEmail", email);
                window.location.href = "user-home.html";
            } else {
                alert(result);
            }
        } catch (err) {
            console.error(err);
            alert("Error logging in!");
        }
    });
}
