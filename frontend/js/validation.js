
// Validate name
function validateName(name) {
    return name.trim().length >= 3;
}

// Validate email
function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Validate password
function validatePassword(password) {
    return password.length >= 6;
}

// Validate phone number
function validatePhone(phone) {
    if (!phone.trim()) return true;

    const phonePattern = /^[0-9]{10}$/;
    return phonePattern.test(phone);
}

// Registration validation
const registrationValidationForm = document.getElementById("registerForm");

if (registrationValidationForm) {
    registrationValidationForm.addEventListener("submit", (event) => {

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        if (!validateName(name)) {
            event.preventDefault();
            alert("Name must contain at least 3 characters.");
        }
        else if (!validateEmail(email)) {
            event.preventDefault();
            alert("Enter a valid email address.");
        }
        else if (!validatePassword(password)) {
            event.preventDefault();
            alert("Password must contain at least 6 characters.");
        }
    });
}

// Contact phone validation
// Use a different variable name to avoid duplicate declaration
const contactValidationForm = document.getElementById("contactForm");

if (contactValidationForm) {
    contactValidationForm.addEventListener("submit", (event) => {

        const phone = document.getElementById("phone").value;

        if (!validatePhone(phone)) {
            event.preventDefault();
            event.stopImmediatePropagation();
            alert("Enter a valid 10-digit phone number.");
        }
    });
}
