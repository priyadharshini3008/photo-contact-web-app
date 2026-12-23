
// Get search input and contact grid
const searchInput = document.getElementById("searchInput");
const contactGrid = document.getElementById("contactGrid");

// Railway backend URL
const BACKEND_URL = "https://photo-contact-web-app-production-c256c3ec.up.railway.app";

// Store all contacts
let allContacts = [];

// Get contacts from backend
async function getContactsForSearch() {
    try {
        const response = await apiRequest("/contacts");
        console.log("Contacts API response:", response);

        allContacts = Array.isArray(response)
            ? response
            : response.contacts || [];

        displaySearchResults(allContacts);

    } catch (error) {
        console.error("Search error:", error.message);

        if (contactGrid) {
            contactGrid.innerHTML = "<p>Unable to load contacts.</p>";
        }
    }
}

// Display contacts
function displaySearchResults(contacts) {

    if (!contactGrid) return;

    contactGrid.innerHTML = "";

    if (!contacts || contacts.length === 0) {
        contactGrid.innerHTML = "<p>No contacts found.</p>";
        return;
    }

    contacts.forEach(function(contact) {

        // Contact card
        const card = document.createElement("div");
        card.className = "contact-card";

        // Contact image
        const image = document.createElement("img");

        image.src = contact.photo
            ? BACKEND_URL + contact.photo
            : "assets/images/default-avatar.png";

        image.alt = contact.name || "Contact photo";

        // Show default image if uploaded image fails
        image.onerror = function() {
            this.onerror = null;
            this.src = "assets/images/default-avatar.png";
        };

        // Contact name
        const name = document.createElement("h3");
        name.textContent = contact.name || "No name";

        // Phone number
        const phone = document.createElement("p");
        phone.textContent = contact.phone || "No phone number";

        // Email
        const email = document.createElement("p");
        email.textContent = contact.email || "No email";

        // View Details button
        const viewButton = document.createElement("button");
        viewButton.type = "button";
        viewButton.textContent = "View Details";

        viewButton.addEventListener("click", function() {
            window.location.href =
                "contact-details.html?id=" + contact.id;
        });

        // Edit button
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "icon-button";
        editButton.title = "Edit Contact";

        const editIcon = document.createElement("img");
        editIcon.src = "assets/icons/edit.svg";
        editIcon.alt = "Edit";

        editButton.appendChild(editIcon);

        editButton.addEventListener("click", function() {
            window.location.href =
                "contact-details.html?id=" + contact.id;
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "icon-button";
        deleteButton.title = "Delete Contact";

        const deleteIcon = document.createElement("img");
        deleteIcon.src = "assets/icons/delete.svg";
        deleteIcon.alt = "Delete";

        deleteButton.appendChild(deleteIcon);

        deleteButton.addEventListener("click", async function() {

            const confirmDelete = confirm(
                "Are you sure you want to delete " +
                contact.name + "?"
            );

            if (!confirmDelete) return;

            try {
                await apiRequest(
                    "/contacts/" + contact.id,
                    "DELETE"
                );

                alert("Contact deleted successfully!");

                await getContactsForSearch();

            } catch (error) {
                alert("Delete failed: " + error.message);
            }
        });

        // Action buttons
        const actionButtons = document.createElement("div");
        actionButtons.className = "contact-actions";

        actionButtons.append(
            viewButton,
            editButton,
            deleteButton
        );

        // Add elements to card
        card.append(
            image,
            name,
            phone,
            email,
            actionButtons
        );

        // Add card to grid
        contactGrid.appendChild(card);

    });
}

// Search contacts
if (searchInput) {

    searchInput.addEventListener("input", function() {

        const searchValue = searchInput.value
            .toLowerCase()
            .trim();

        const filteredContacts = allContacts.filter(function(contact) {

            return (
                (contact.name || "").toLowerCase().includes(searchValue) ||
                (contact.phone || "").toLowerCase().includes(searchValue) ||
                (contact.email || "").toLowerCase().includes(searchValue)
            );

        });

        displaySearchResults(filteredContacts);

    });

    // Load contacts when dashboard opens
    getContactsForSearch();
}
