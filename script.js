/* =========================================
   MAIN PORTFOLIO / JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const hamburger = document.getElementById("hamburger");
    const sideMenu = document.getElementById("sideMenu");
    const backToTop = document.getElementById("backToTop");
    const header = document.querySelector(".navbar");

    const navLinks = document.querySelectorAll(
        ".desktop-nav a, .side-menu a"
    );

    const sections = [
        "projects",
        "about",
        "skills",
        "software",
        "contact"
    ].map(id => document.getElementById(id)).filter(Boolean);

    let navigationTarget = null;
    let navigationTimeout = null;
    let ticking = false;


    /* =====================================
       MOBILE MENU
       ===================================== */

    function setMenu(open) {

        if (!hamburger || !sideMenu) return;

        sideMenu.classList.toggle("open", open);

        sideMenu.inert = !open;

        hamburger.setAttribute(
            "aria-expanded",
            String(open)
        );

        hamburger.setAttribute(
            "aria-label",
            open ? "Close navigation menu" : "Open navigation menu"
        );

        hamburger.textContent = open ? "✕" : "☰";
    }

    if (hamburger && sideMenu) {

        hamburger.addEventListener("click", () => {

            setMenu(!sideMenu.classList.contains("open"));

        });

        document.addEventListener("click", event => {

            if (
                sideMenu.classList.contains("open") &&
                !sideMenu.contains(event.target) &&
                !hamburger.contains(event.target)
            ) {
                setMenu(false);
            }

        });

    }

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            setMenu(false);
        }

    });


    /* =====================================
       ACTIVE NAVIGATION
       ===================================== */

    function setActiveSection(id) {

        navLinks.forEach(link => {

            const active =
                link.getAttribute("href") === "#" + id;

            link.classList.toggle("active", active);

            if (active) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }


    function headerHeight() {

        return header
            ? header.getBoundingClientRect().height
            : 70;

    }


    function updateActiveNavigation() {

        if (navigationTarget !== null) return;

        const detectionLine = headerHeight() + 35;

        let current = "";

        sections.forEach(section => {

            if (
                section.getBoundingClientRect().top <=
                detectionLine
            ) {
                current = section.id;
            }

        });

        if (window.scrollY < 100) {
            current = "";
        }

        // En el final de la página, marcar Contact.
        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 5;

        if (atBottom) {
            current = "contact";
        }

        setActiveSection(current);

    }


    /* =====================================
       NAVIGATE TO SECTION
       ===================================== */

    function navigateTo(id) {

        const section = document.getElementById(id);

        if (!section) return;

        clearTimeout(navigationTimeout);

        navigationTarget = id;

        setActiveSection(id);

        // Mantener abierto el menú hamburguesa.
        // Se cierra manualmente con X, Escape
        // o haciendo clic fuera.

        const targetTop = Math.max(
            0,
            window.scrollY +
            section.getBoundingClientRect().top -
            headerHeight() -
            15
        );

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: targetTop,
            behavior: reducedMotion ? "instant" : "smooth"
        });

        history.replaceState(
            null,
            "",
            "#" + id
        );

        navigationTimeout = setTimeout(() => {

            navigationTarget = null;

            requestUpdate();

        }, reducedMotion ? 50 : 1000);

    }


    navLinks.forEach(link => {

        link.addEventListener("click", event => {

            const href = link.getAttribute("href");

            if (!href || !href.startsWith("#")) return;

            const id = href.substring(1);

            event.preventDefault();

            navigateTo(id);

        });

    });


    /* =====================================
       CANCEL AUTOMATIC NAVIGATION
       ===================================== */

    function cancelNavigation() {

        if (navigationTarget === null) return;

        clearTimeout(navigationTimeout);

        navigationTarget = null;

        requestUpdate();

    }


    ["wheel", "touchstart"].forEach(type => {

        window.addEventListener(
            type,
            cancelNavigation,
            { passive: true }
        );

    });


    window.addEventListener("keydown", event => {

        const movementKeys = [
            "ArrowUp",
            "ArrowDown",
            "PageUp",
            "PageDown",
            "Home",
            "End"
        ];

        if (movementKeys.includes(event.key)) {
            cancelNavigation();
        }

    });


    /* =====================================
       PROJECT ACCORDIONS
       ===================================== */

    const projectCards = document.querySelectorAll(
        ".project-card"
    );

    projectCards.forEach(card => {

        const projectHeader = card.querySelector(
            ".project-header"
        );

        if (!projectHeader) return;

        projectHeader.addEventListener("click", () => {

            const open = card.classList.toggle("open");

            projectHeader.setAttribute(
                "aria-expanded",
                String(open)
            );

            // Actualizar la navegación si cambia
            // la altura de la página.
            requestUpdate();

        });

    });


    /* =====================================
       PROJECT FILTERS
       ===================================== */

    const filterButtons = document.querySelectorAll(
        ".filter-btn"
    );

    const filterStatus = document.getElementById(
        "filterStatus"
    );


    function applyFilter(filter) {

        let visibleCount = 0;

        projectCards.forEach(card => {

            const visible =
                filter === "all" ||
                card.classList.contains(filter);

            card.hidden = !visible;

            if (visible) {
                visibleCount++;
            }

        });

        if (filterStatus) {

            filterStatus.textContent =
                visibleCount === 0
                    ? "No projects in this category yet."
                    : "";

        }

        requestUpdate();

    }


    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {

                const active = btn === button;

                btn.classList.toggle("active", active);

                btn.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            });

            applyFilter(button.dataset.filter);

        });

    });


    /* =====================================
       BACK TO TOP
       ===================================== */

    function updateBackToTop() {

        if (!backToTop) return;

        const visible = window.scrollY > 400;

        backToTop.classList.toggle(
            "visible",
            visible
        );

        backToTop.tabIndex = visible ? 0 : -1;

    }


    if (backToTop) {

        backToTop.addEventListener("click", () => {

            clearTimeout(navigationTimeout);

            navigationTarget = "top";

            setActiveSection("");

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "instant" : "smooth"
            });

            history.replaceState(
                null,
                "",
                window.location.pathname +
                window.location.search
            );

            navigationTimeout = setTimeout(() => {

                navigationTarget = null;

                requestUpdate();

            }, reducedMotion ? 50 : 1000);

        });

    }


    /* =====================================
       LOGO / BACK TO HOME
       ===================================== */

    const logo = document.querySelector(".logo");

    if (logo) {

        logo.addEventListener("click", event => {

            if (logo.getAttribute("href") !== "#home") {
                return;
            }

            event.preventDefault();

            clearTimeout(navigationTimeout);

            navigationTarget = "top";

            setActiveSection("");

            setMenu(false);

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "instant" : "smooth"
            });

            history.replaceState(
                null,
                "",
                window.location.pathname +
                window.location.search
            );

            navigationTimeout = setTimeout(() => {

                navigationTarget = null;

                requestUpdate();

            }, reducedMotion ? 50 : 1000);

        });

    }


    /* =====================================
       REVEAL ANIMATIONS
       ===================================== */

    const reveals = document.querySelectorAll(".reveal");


    function revealElements() {

        reveals.forEach(element => {

            const top = element.getBoundingClientRect().top;

            if (top < window.innerHeight - 80) {

                element.classList.add("active");

            }

        });

    }


    /* =====================================
       SCROLL UPDATES
       ===================================== */

    function requestUpdate() {

        if (ticking) return;

        ticking = true;

        requestAnimationFrame(() => {

            updateActiveNavigation();

            updateBackToTop();

            revealElements();

            ticking = false;

        });

    }


    window.addEventListener(
        "scroll",
        requestUpdate,
        { passive: true }
    );


    window.addEventListener("resize", () => {

        if (window.innerWidth > 950) {
            setMenu(false);
        }

        cancelNavigation();

        requestUpdate();

    });


    window.addEventListener("load", requestUpdate);


    /* =====================================
       INITIAL STATE
       ===================================== */

    if (window.location.hash) {

        const id = window.location.hash.substring(1);

        if (document.getElementById(id)) {
            setActiveSection(id);
        }

    }

    requestUpdate();

});