
async function loadNavbar() {
    const container = document.getElementById("navbar-placeholder");

    if (!container) return;

    try {
        const response = await fetch("/components/navbar.html");

        if (!response.ok) {
            throw new Error(`Could not load navbar: ${response.status}`);
        }

        container.innerHTML = await response.text();

        const menuToggle = document.getElementById("menuToggle");
        const navLinks = document.getElementById("navLinks");
        const dropdowns = document.querySelectorAll(".dropdown");

        if (!menuToggle || !navLinks) {
            throw new Error("Navbar menu elements could not be found.");
        }

        const isHomePage =
            window.location.pathname === "/" ||
            window.location.pathname.endsWith("/index.html");

        // -----------------------------------------
        // MOBILE HAMBURGER MENU
        // -----------------------------------------

        menuToggle.addEventListener("click", () => {
            const open = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", open);
        });

        // -----------------------------------------
        // EXPERIENCE AND PROJECTS DROPDOWNS
        // -----------------------------------------

        dropdowns.forEach(dropdown => {
            const toggle = dropdown.querySelector(".nav-link");

            if (!toggle) return;

            toggle.addEventListener("click", (e) => {
                // Prevent navigating to the homepage anchor
                // when clicking a dropdown heading.
                e.preventDefault();

                const isMobile = window.innerWidth <= 640;
                const wasOpen = dropdown.classList.contains("open");

                // Close other dropdowns first
                dropdowns.forEach(otherDropdown => {
                    if (otherDropdown !== dropdown) {
                        otherDropdown.classList.remove("open");

                        const otherToggle =
                            otherDropdown.querySelector(".nav-link");

                        if (otherToggle) {
                            otherToggle.setAttribute("aria-expanded", "false");
                        }
                    }
                });

                // Toggle the selected dropdown
                const open = !wasOpen;

                dropdown.classList.toggle("open", open);
                toggle.setAttribute("aria-expanded", open);

                // On the homepage, scroll to the corresponding section.
                // Do this whether the dropdown is opening or closing.
                if (isHomePage && !isMobile) {
                    const href = toggle.getAttribute("href");
                    const targetId = href.split("#")[1];
                    const targetSection = document.getElementById(targetId);

                    if (targetSection) {
                        targetSection.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });
                    }
                }
            });
        });

        // -----------------------------------------
        // CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
        // -----------------------------------------

        document.addEventListener("click", (e) => {
            if (!e.target.closest(".dropdown")) {
                dropdowns.forEach(dropdown => {
                    dropdown.classList.remove("open");

                    const toggle = dropdown.querySelector(".nav-link");

                    if (toggle) {
                        toggle.setAttribute("aria-expanded", "false");
                    }
                });
            }
        });

        // -----------------------------------------
        // CLOSE MOBILE MENU AFTER SELECTING A PAGE
        // -----------------------------------------

        navLinks.querySelectorAll(".dropdown-menu a, > .nav-link").forEach(link => {
            link.addEventListener("click", () => {
                if (window.innerWidth <= 640) {
                    navLinks.classList.remove("open");
                    menuToggle.setAttribute("aria-expanded", "false");
                }
            });
        });

    } catch (error) {
        console.error("Navbar loading error:", error);
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadNavbar);
} else {
    loadNavbar();
}
