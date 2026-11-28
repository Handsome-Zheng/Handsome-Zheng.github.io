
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

        if (!menuToggle || !navLinks) {
            throw new Error("Navbar menu elements could not be found.");
        }

        // Mobile menu
        menuToggle.addEventListener("click", () => {
            const open = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", open);
        });

        // Experience and Projects dropdowns
        document.querySelectorAll(".dropdown").forEach(dropdown => {
            const toggle = dropdown.querySelector(".nav-link");

            toggle.addEventListener("click", (e) => {

                // Mobile: preserve existing behavior
                if (window.innerWidth <= 640) {
                    e.preventDefault();

                    const open = dropdown.classList.toggle("open");
                    toggle.setAttribute("aria-expanded", open);

                    return;
                }

                // Desktop: toggle dropdown
                e.preventDefault();

                const open = dropdown.classList.toggle("open");
                toggle.setAttribute("aria-expanded", open);

                // On homepage, also scroll to the corresponding section
                const isHomePage =
                    window.location.pathname === "/" ||
                    window.location.pathname.endsWith("/index.html");

                if (isHomePage) {
                    const targetId = toggle.getAttribute("href").split("#")[1];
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

    } catch (error) {
        console.error("Navbar loading error:", error);
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadNavbar);
} else {
    loadNavbar();
}
