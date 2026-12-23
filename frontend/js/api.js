
const API_BASE_URL = "https://photo-contact-web-app-production-c256c3ec.up.railway.app/api";

async function apiRequest(endpoint, method = "GET", data = null) {
    const token = localStorage.getItem("token");

    const options = {
        method: method,
        headers: {}
    };

    // Add authentication token
    if (token) {
        options.headers.Authorization = `Bearer ${token}`;
    }

    // Send JSON data if provided
    if (data) {
        options.headers["Content-Type"] = "application/json";
        options.body = JSON.stringify(data);
    }

    const response = await fetch(API_BASE_URL + endpoint, options);

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "API request failed");
    }

    return result;
}
