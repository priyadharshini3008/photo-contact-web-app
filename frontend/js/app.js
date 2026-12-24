
// Check whether the user is logged in
function checkLogin() {
    const token = sessionStorage.getItem("token");

    if (!token) {
        window.location.replace("login.html");
        return false;
    }

    return true;
}

// Logout function
function logout() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    window.location.replace("login.html");
}

// Check login when dashboard opens
if (document.getElementById("contactGrid")) {
    checkLogin();
}

// Connect logout button
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", logout);
}
