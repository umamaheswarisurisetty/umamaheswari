/* =================================
   THEME TOGGLE
================================= */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");


// Load saved theme

const savedTheme = localStorage.getItem("portfolio-theme");


// Apply saved theme

if (savedTheme === "dark") {

    document.documentElement.setAttribute("data-theme", "dark");

    themeIcon.textContent = "☀";

} else {

    document.documentElement.removeAttribute("data-theme");

    themeIcon.textContent = "☾";

}


// Toggle theme

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {

        document.documentElement.removeAttribute("data-theme");

        localStorage.setItem("portfolio-theme", "light");

        themeIcon.textContent = "☾";

    } else {

        document.documentElement.setAttribute("data-theme", "dark");

        localStorage.setItem("portfolio-theme", "dark");

        themeIcon.textContent = "☀";

    }

});


/* =================================
   MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navItems = navLinks.querySelectorAll("a");


// Open and close menu

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close menu after clicking a navigation link

navItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


// Close menu with Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.focus();

    }

});


/* =================================
   SCROLL REVEAL ANIMATION
================================= */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


if (prefersReducedMotion.matches) {

    revealElements.forEach((element) => {

        element.classList.add("active");

    });

} else {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,

            rootMargin: "0px 0px -40px 0px"

        }

    );


    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

}


/* =================================
   PROJECT PLACEHOLDER PROTECTION
================================= */

const placeholderLinks = document.querySelectorAll(
    ".placeholder-link"
);


placeholderLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        if (link.getAttribute("href") === "#") {

            event.preventDefault();

        }

    });

});


/* =================================
   CURRENT YEAR
================================= */

// Automatically update the copyright year
// if a copyright year is added to the footer later.

console.log("Uma Maheswari Surisetty - Portfolio Loaded Successfully.");