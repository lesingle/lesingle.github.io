
// LI Engineering Portfolio
// Responsive navigation

"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    // Update menu visibility and accessibility attributes
    function setMenuState(isOpen) {

        navLinks.classList.toggle("is-open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );
    }

    // Open or close the mobile menu
    menuToggle.addEventListener("click", () => {

        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        setMenuState(!isOpen);
    });

    // Close the menu when a navigation link is selected
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            setMenuState(false);
        });
    });

    // Support closing the menu with the Escape key
    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            menuToggle.getAttribute("aria-expanded") === "true"
        ) {
            setMenuState(false);
            menuToggle.focus();
        }
    });

    // Reset the menu when switching between screen sizes
    const mobileViewport =
        window.matchMedia("(max-width: 600px)");

    mobileViewport.addEventListener("change", () => {
        setMenuState(false);
    });

    // Enable JavaScript-dependent navigation styling
    document.documentElement.classList.add("js-enabled");
}
