
// ===============================
// EMAIL REAL-TIME VALIDATION
// ===============================

const registerEmail = document.getElementById("email");
const emailMessage = document.getElementById("emailMessage");

function validateRegisterEmail() {

    if (!registerEmail || !emailMessage) return true;

    const email = registerEmail.value.trim();

    // Empty email
    if (email === "") {
        emailMessage.textContent = "";
        registerEmail.setCustomValidity("");
        return false;
    }

    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        emailMessage.textContent = "Please enter a valid email address.";
        emailMessage.style.color = "red";

        registerEmail.setCustomValidity("Please enter a valid email address.");

        return false;

    }

    emailMessage.textContent = "Valid email format.";
    emailMessage.style.color = "green";

    registerEmail.setCustomValidity("");

    return true;
}


// Check email while typing
if (registerEmail && emailMessage) {

    registerEmail.addEventListener("input", validateRegisterEmail);

}


// ===============================
// USER REGISTRATION
// ===============================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = registerEmail.value.trim();
        const password = document.getElementById("password").value;

        const message = document.getElementById("message");

        // Validate email before registration
        if (!validateRegisterEmail()) {
            registerEmail.reportValidity();
            return;
        }

        if (!registerForm.checkValidity()) {
            registerForm.reportValidity();
            return;
        }

        try {

            const result = await apiRequest("/auth/register", "POST", {
                name,
                email,
                password
            });

            message.textContent = result.message;
            message.style.color = "green";

            registerForm.reset();

            emailMessage.textContent = "";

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
