// Check whether the user is logged in
function checkLogin() {
    const token = sessionStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
    }
}

// Logout function
function logout() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    window.location.href = "login.html";
}

// Connect logout buttons
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", logout);
}