// main.js - All interactivity for Campus Café.
// Requires js/data.js, which defines the drinks array.
// Features: dark mode, saved drinks, mobile navigation,
// character counter, and Read More / Show Less.


/* Storage Settings */

const STORAGE_KEYS = {
    saved: "cafe-saved-ids",
    theme: "cafe-theme"
};

const MESSAGE_LIMIT = 500;

let savedIds = [];


/* Helper Functions */

// Read a value from localStorage.
function readStorage(key) {
    try {
        return window.localStorage.getItem(key);
    } catch (error) {
        return null;
    }
}

// Save a value to localStorage.
function writeStorage(key, value) {
    try {
        window.localStorage.setItem(key, value);
    } catch (error) {
        // The website still works if storage is unavailable.
    }
}

// Format the drink price with two decimal places.
function formatPrice(price) {
    return "$" + price.toFixed(2);
}

// Find a drink using its ID.
function findDrink(id) {
    return drinks.find(function (drink) {
        return drink.id === id;
    });
}

// Read a numeric ID from the URL.
function getQueryNumber(name) {
    const value = new URLSearchParams(window.location.search).get(name);
    const number = Number(value);

    return value !== null && Number.isInteger(number)
        ? number
        : null;
}


/* Mobile Navigation */

// Open and close the mobile navigation drawer.
function initMobileMenu() {
    const drawer = document.getElementById("mobile-menu");

    const openButton =
        document.getElementById("menu-open") ||
        document.querySelector(".navbar-toggler");

    const closeButton =
        document.getElementById("menu-close") ||
        document.querySelector("#mobile-menu .drawer-header button");

    if (!drawer || !openButton || !closeButton) {
        return;
    }

    // Avoid conflicts with native command attributes.
    openButton.removeAttribute("commandfor");
    openButton.removeAttribute("command");

    closeButton.removeAttribute("commandfor");
    closeButton.removeAttribute("command");

    openButton.setAttribute("aria-expanded", "false");
    openButton.setAttribute("aria-controls", "mobile-menu");

    openButton.addEventListener("click", function () {
        if (!drawer.open) {
            drawer.showModal();
        }

        openButton.setAttribute("aria-expanded", "true");
    });

    closeButton.addEventListener("click", function () {
        drawer.close();
    });

    // Reset the menu state when the drawer closes.
    drawer.addEventListener("close", function () {
        openButton.setAttribute("aria-expanded", "false");
    });
}


/* Dark Mode */

// Apply the selected theme and update the button.
function applyTheme(theme) {
    const isDark = theme === "dark";

    document.documentElement.setAttribute("data-bs-theme", theme);

    const button = document.getElementById("theme-toggle");

    if (button) {
        button.setAttribute("aria-pressed", String(isDark));

        button.textContent = isDark
            ? "Light mode"
            : "Dark mode";
    }
}

// Load the saved theme and listen for button clicks.
function initTheme() {
    const stored = readStorage(STORAGE_KEYS.theme);

    applyTheme(stored === "dark" ? "dark" : "light");

    const button = document.getElementById("theme-toggle");

    if (button) {
        button.addEventListener("click", function () {
            const current = document.documentElement
                .getAttribute("data-bs-theme");

            const next = current === "dark" ? "light" : "dark";

            applyTheme(next);

            writeStorage(STORAGE_KEYS.theme, next);
        });
    }
}


/* Saved Drinks */

// Load saved drink IDs from localStorage.
function loadSavedIds() {
    try {
        const parsed = JSON.parse(
            readStorage(STORAGE_KEYS.saved) || "[]"
        );

        return Array.isArray(parsed)
            ? parsed.filter(function (id) {
                return findDrink(id);
            })
            : [];

    } catch (error) {
        return [];
    }
}

// Update the saved counter in the navbar.
function updateSavedCount() {
    const badge = document.getElementById("saved-count");

    if (badge) {
        badge.textContent = String(savedIds.length);
    }
}

// Update the text and appearance of a Save button.
function applySaveButtonState(button, isSaved) {
    button.setAttribute("aria-pressed", String(isSaved));

    button.textContent = isSaved ? "Saved ✓" : "Save";

    button.classList.toggle("btn-solid", isSaved);
    button.classList.toggle("btn-outline", !isSaved);
    button.classList.toggle("saved", isSaved);

    const drink = findDrink(Number(button.dataset.id));

    if (drink) {
        button.setAttribute(
            "aria-label",
            (isSaved ? "Saved " : "Save ") + drink.title
        );
    }
}

// Synchronize all Save buttons with the saved list.
function syncSaveButtons() {
    document.querySelectorAll(".save-btn").forEach(function (button) {
        const id = Number(button.dataset.id);

        applySaveButtonState(button, savedIds.includes(id));
    });
}

// Add or remove a drink from the saved list.
function toggleSaved(id) {
    if (!findDrink(id)) {
        return;
    }

    savedIds = savedIds.includes(id)
        ? savedIds.filter(function (savedId) {
            return savedId !== id;
        })
        : savedIds.concat(id);

    writeStorage(STORAGE_KEYS.saved, JSON.stringify(savedIds));

    updateSavedCount();
    syncSaveButtons();
}

// Listen for clicks on Save buttons.
function initSaveButtons() {
    savedIds = loadSavedIds();

    updateSavedCount();

    document.addEventListener("click", function (event) {
        const button = event.target.closest(".save-btn");

        if (button) {
            toggleSaved(Number(button.dataset.id));
        }
    });

    syncSaveButtons();
}


/* Homepage Cards */

// Create the HTML for one drink card.
function createCardHtml(drink) {
    return `
        <div class="col-12 md:col-6 lg:col-3">

            <article class="card drink-card">

                <img
                    src="${drink.image}"
                    alt="${drink.alt}"
                    class="drink-image"
                    loading="lazy">

                <div class="card-body">

                    <p class="card-category">
                        ${drink.category}
                    </p>

                    <h3 class="card-title">
                        ${drink.title}
                    </h3>

                    <p class="card-text">
                        ${drink.description}
                    </p>

                    <div class="card-actions">

                        <a
                            class="btn btn-solid theme-primary"
                            href="detail.html?id=${drink.id}"
                            aria-label="Details for ${drink.title}">
                            Details
                        </a>

                        <button
                            class="btn btn-outline theme-primary save-btn"
                            type="button"
                            data-id="${drink.id}"
                            aria-pressed="false"
                            aria-label="Save ${drink.title}">
                            Save
                        </button>

                    </div>

                </div>

            </article>

        </div>
    `;
}

// Generate all drink cards from the data array.
function renderCards(list) {
    const grid = document.getElementById("card-container");

    if (grid) {
        grid.innerHTML = list.map(createCardHtml).join("");

        syncSaveButtons();
    }
}

// Initialize the homepage.
function initHub() {
    renderCards(drinks);
}


/* Detail Page */

// Display the selected drink using its URL ID.
function initDetail() {
    const drink = findDrink(getQueryNumber("id")) || drinks[0];

    document.title = drink.title + " | Campus Café";

    document.getElementById("detail-title").textContent =
        drink.title;

    document.getElementById("detail-lead").textContent =
        drink.description;


    // Drink image

    const image = document.getElementById("detail-image");

    image.src = drink.image;
    image.alt = drink.alt;


    // Overview

    document.getElementById("overview-first").textContent =
        drink.overview[0];

    document.getElementById("overview-more").innerHTML =
        drink.overview.slice(1).map(function (paragraph) {
            return "<p>" + paragraph + "</p>";
        }).join("");


    // Key points

    document.getElementById("key-points").innerHTML =
        drink.keyPoints.map(function (point) {
            return "<li>" + point + "</li>";
        }).join("");


    // FAQ accordion

    document.getElementById("faq-list").innerHTML =
        drink.faq.map(function (item, index) {
            return `
                <details class="accordion-item"
                    name="faq"
                    ${index === 0 ? "open" : ""}>

                    <summary class="accordion-header">
                        ${item.q}
                    </summary>

                    <div class="accordion-body">
                        ${item.a}
                    </div>

                </details>
            `;
        }).join("");


    // Drink information

    document.getElementById("meta-category").textContent =
        drink.category;

    document.getElementById("meta-price").textContent =
        formatPrice(drink.price);

    document.getElementById("meta-size").textContent =
        drink.size;

    document.getElementById("meta-caffeine").textContent =
        drink.caffeine;

    document.getElementById("meta-ingredients").textContent =
        drink.ingredients;


    // Contact link

    document.getElementById("contact-link").href =
        "contact.html?drink=" + drink.id;


    // Save button

    const saveButton = document.getElementById("detail-save");

    saveButton.dataset.id = drink.id;

    saveButton.setAttribute(
        "aria-label",
        "Save " + drink.title
    );

    syncSaveButtons();

    initReadMore();
}


/* Read More / Show Less */

// Toggle additional overview content.
function initReadMore() {
    const button = document.getElementById("read-more-btn");
    const extra = document.getElementById("overview-more");

    if (!button || !extra) {
        return;
    }

    if (!extra.innerHTML.trim()) {
        button.hidden = true;
        return;
    }

    button.addEventListener("click", function () {
        const willOpen = extra.hidden;

        extra.hidden = !willOpen;

        button.setAttribute(
            "aria-expanded",
            String(willOpen)
        );

        button.textContent = willOpen
            ? "Show less"
            : "Read more";
    });
}


/* Character Counter */

// Update the message character counter.
function updateCharCount() {
    const message = document.getElementById("message");
    const counter = document.getElementById("char-count");

    const length = message.value.length;

    counter.textContent =
        length + " / " + MESSAGE_LIMIT + " characters";

    counter.classList.toggle(
        "is-near-limit",
        length >= MESSAGE_LIMIT * 0.9
    );
}


/* Contact Page */

// Initialize the contact form and its interactions.
function initContact() {
    const topic = document.getElementById("topic");

    topic.innerHTML =
        '<option value="">Choose a topic</option>' +
        '<option value="General question">General question</option>' +
        '<option value="Feedback">Feedback</option>' +
        drinks.map(function (drink) {
            return `
                <option value="${drink.title}">
                    Question about ${drink.title}
                </option>
            `;
        }).join("");


    // Select the drink when arriving from a detail page.

    const chosen = findDrink(getQueryNumber("drink"));

    if (chosen) {
        topic.value = chosen.title;
    }


    // Character counter

    const message = document.getElementById("message");

    message.maxLength = MESSAGE_LIMIT;

    message.addEventListener("input", updateCharCount);

    updateCharCount();


    // Contact form validation

    const form = document.getElementById("contact-form");
    const dialog = document.getElementById("confirm-dialog");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const firstName =
            document.getElementById("first-name").value.trim();

        document.getElementById("confirm-text").textContent =
            "Thank you, " + firstName +
            "! Your form has been completed successfully. " +
            "This is a demonstration website, so no message has been sent.";

        form.reset();

        updateCharCount();

        dialog.showModal();
    });
}


/* Initialize Website */

// Run shared features and page-specific functions.
function init() {
    initMobileMenu();
    initTheme();
    initSaveButtons();

    const page = document.body.dataset.page;

    if (page === "hub") {
        initHub();

    } else if (page === "detail") {
        initDetail();

    } else if (page === "contact") {
        initContact();
    }
}

document.addEventListener("DOMContentLoaded", init);