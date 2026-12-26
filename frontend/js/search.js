
// Get search input and contact grid
const searchInput = document.getElementById("searchInput");
const contactGrid = document.getElementById("contactGrid");

// Railway backend URL
const BACKEND_URL = "https://photo-contact-web-app-production-c256c3ec.up.railway.app";

// Store currently displayed contacts
let allContacts = [];

// Search timeout
let searchTimeout;


// 1. Fetch contacts from backend
async function getContactsForSearch(searchValue = "") {

    try {

        const endpoint = `/contacts?search=${encodeURIComponent(searchValue)}`;

        // Send search keyword to backend
        const response = await apiRequest(endpoint);

        console.log("Backend search response:", response);

        allContacts = Array.isArray(response)
            ? response
            : response.contacts || [];

        // Display backend search results
        displaySearchResults(allContacts);

    } catch (error) {

        console.error("Search error:", error.message);

        if (contactGrid) {
            contactGrid.innerHTML =
                "<p>Unable to load contacts. Please try again.</p>";
        }
    }
}


// 2. Display contacts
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

        // Default image if uploaded image fails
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


        // Delete contact from backend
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

                // Refresh current search results
                await getContactsForSearch(
                    searchInput ? searchInput.value.trim() : ""
                );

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


        // Add all elements to contact card
        card.append(
            image,
            name,
            phone,
            email,
            actionButtons
        );


        // Add card to contact grid
        contactGrid.appendChild(card);

    });

}


// 3. Search contacts through backend
if (searchInput) {

    searchInput.addEventListener("input", function() {

        const searchValue = searchInput.value.trim();

        // Wait until user pauses typing
        clearTimeout(searchTimeout);

        searchTimeout = setTimeout(function() {

            getContactsForSearch(searchValue);

        }, 300);

    });


    // 4. Load all contacts when dashboard opens
    getContactsForSearch();

}
