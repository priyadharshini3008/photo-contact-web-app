
const API_BASE_URL = "https://photo-contact-web-app-production-c256c3ec.up.railway.app/api";

async function apiRequest(endpoint, method = "GET", data = null) {
    const token = sessionStorage.getItem("token");

    const options = {
        method: method,
        headers: {}
    };

    if (token) {
        options.headers.Authorization = `Bearer ${token}`;
    }

    if (data) {
        options.headers["Content-Type"] = "application/json";
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(API_BASE_URL + endpoint, options);

        const text = await response.text();

        let result = {};

        if (text) {
            try {
                result = JSON.parse(text);
            } catch {
                throw new Error("Server returned an invalid response.");
            }
        }

        if (!response.ok) {
            throw new Error(result.message || "API request failed");
        }

        return result;

    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}
