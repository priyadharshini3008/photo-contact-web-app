
// Get profile form
const profileForm = document.getElementById("profileForm");

if (profileForm) {

    const nameInput = document.getElementById("profileName");
    const emailInput = document.getElementById("profileEmail");
    const photoInput = document.getElementById("profilePhoto");
    const photoPreview = document.getElementById("profilePreview");
    const message = document.getElementById("message");

    let currentPhoto = null;

    // Load user profile
    async function loadProfile() {
        try {
            const user = await apiRequest("/profile");

            nameInput.value = user.name || "";
            emailInput.value = user.email || "";

            currentPhoto = user.profile_photo;

            if (currentPhoto) {
                photoPreview.src =
                    API_BASE_URL.replace(/\/api$/, "") + currentPhoto;
            }

        } catch (error) {
            message.textContent = error.message;
            message.style.color = "red";
        }
    }

    // Preview selected photo
    photoInput.addEventListener("change", () => {

        const file = photoInput.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            message.textContent = "Please select a JPG, PNG or WEBP image.";
            message.style.color = "red";
            photoInput.value = "";
            return;
        }

        photoPreview.src = URL.createObjectURL(file);

        message.textContent = "";
    });

    // Upload profile photo
    async function uploadProfilePhoto(file) {

        const formData = new FormData();

        formData.append("photo", file);

        const response = await fetch(
            `${API_BASE_URL}/upload`,
            {
                method: "POST",
                headers: {
                    Authorization:
                        `Bearer ${sessionStorage.getItem("token")}`
                },
                body: formData
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Photo upload failed"
            );
        }

        return result.photo;
    }

    // Update profile
    profileForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        try {

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();

            if (!name || !email) {
                message.textContent = "Please fill all required fields.";
                message.style.color = "red";
                return;
            }

            message.textContent = "Updating profile...";
            message.style.color = "blue";

            // Upload new profile photo if selected
            if (photoInput.files.length > 0) {

                currentPhoto = await uploadProfilePhoto(
                    photoInput.files[0]
                );

            }

            // Update name and email
            const result = await apiRequest(
                "/profile",
                "PUT",
                {
    name: name,
    email: email,
    profile_photo: currentPhoto
     }
            );

            // Update local user details
            const user = JSON.parse(
                sessionStorage.getItem("user") || "{}"
            );

            user.name = name;
            user.email = email;

            sessionStorage.setItem(
                "user",
                JSON.stringify(user)
            );

            message.textContent =
                result.message || "Profile updated successfully!";

            message.style.color = "green";

        } catch (error) {

            message.textContent = error.message;
            message.style.color = "red";

        }

    });

    // Load profile when page opens
    loadProfile();
}
