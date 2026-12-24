
const contactForm = document.getElementById("contactForm");

const pageTitle = document.getElementById("pageTitle");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const photoInput = document.getElementById("photo");
const photoPreview = document.getElementById("photoPreview");

const saveBtn = document.getElementById("saveBtn");
const deleteBtn = document.getElementById("deleteBtn");
const message = document.getElementById("message");

const params = new URLSearchParams(window.location.search);
const contactId = params.get("id");

let currentPhoto = null;

// Check login
if (!sessionStorage.getItem("token")) {
    window.location.href = "login.html";
}

// Preview selected photo
photoInput.addEventListener("change", () => {
    const file = photoInput.files[0];

    if (file) {
        photoPreview.src = URL.createObjectURL(file);
    }
});

// Load existing contact
async function loadContact() {

    if (!contactId) return;

    try {
        const contacts = await apiRequest("/contacts");

        const contact = contacts.find(
            item => String(item.id) === String(contactId)
        );

        if (!contact) {
            message.textContent = "Contact not found";
            contactForm.style.display = "none";
            return;
        }

        pageTitle.textContent = "Edit Contact";

        nameInput.value = contact.name || "";
        phoneInput.value = contact.phone || "";
        emailInput.value = contact.email || "";

        currentPhoto = contact.photo || null;

        if (currentPhoto) {
            photoPreview.src =
                API_BASE_URL.replace(/\/api$/, "") + currentPhoto;
        }

        saveBtn.textContent = "Update Contact";
        deleteBtn.hidden = false;

    } catch (error) {
        message.textContent = error.message;
    }
}

// Upload contact photo
async function uploadPhoto(file) {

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
        throw new Error(result.message || "Photo upload failed");
    }

    return result.photo;
}

// Add or update contact
contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    try {
        saveBtn.disabled = true;
        message.textContent = "Saving contact...";

        let photo = currentPhoto;

        if (photoInput.files.length > 0) {
            photo = await uploadPhoto(photoInput.files[0]);
        }

        const contactData = {
            name: nameInput.value.trim(),
            phone: phoneInput.value.trim(),
            email: emailInput.value.trim(),
            photo: photo
        };

        if (contactId) {

            await apiRequest(
                `/contacts/${contactId}`,
                "PUT",
                contactData
            );

            message.textContent = "Contact updated successfully!";

        } else {

            await apiRequest(
                "/contacts",
                "POST",
                contactData
            );

            message.textContent = "Contact added successfully!";
        }

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);

    } catch (error) {

        message.textContent = error.message;

    } finally {
        saveBtn.disabled = false;
    }
});

// Delete contact
deleteBtn.addEventListener("click", async () => {

    if (!contactId) return;

    const confirmDelete = confirm(
        "Are you sure you want to delete this contact?"
    );

    if (!confirmDelete) return;

    try {

        await apiRequest(
            `/contacts/${contactId}`,
            "DELETE"
        );

        alert("Contact deleted successfully!");

        window.location.href = "dashboard.html";

    } catch (error) {

        message.textContent = error.message;
    }
});

// Initialize page
loadContact();
