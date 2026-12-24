
// ===============================
// USER REGISTRATION
// ===============================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const message = document.getElementById("message");

        try {

            const result = await apiRequest("/auth/register", "POST", {
                name,
                email,
                password
            });

            message.textContent = result.message;
            message.style.color = "green";

            registerForm.reset();

        } catch (error) {

            message.textContent = error.message;
            message.style.color = "red";

        }

    });

}


// ===============================
// USER LOGIN
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const message = document.getElementById("message");

        try {

            const result = await apiRequest("/auth/login", "POST", {
                email,
                password
            });

            sessionStorage.setItem("token", result.token);

            sessionStorage.setItem(
                "user",
                JSON.stringify(result.user)
            );

            message.textContent = "Login successful!";
            message.style.color = "green";

            window.location.href = "dashboard.html";

        } catch (error) {

            message.textContent = error.message;
            message.style.color = "red";

        }

    });

}
