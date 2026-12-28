/* =========================================
   MAIN PORTFOLIO JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================
       ELEMENTS
       ===================================== */

    const hamburger = document.getElementById("hamburger");
    const sideMenu = document.getElementById("sideMenu");
    const backToTop = document.getElementById("backToTop");
    const header = document.querySelector(".navbar");
    const logo = document.querySelector(".logo");

    const navLinks = document.querySelectorAll(
        ".desktop-nav a, .side-menu a"
    );

    const sections = [
        "projects",
        "about",
        "skills",
        "software",
        "contact"
    ]
        .map(id => document.getElementById(id))
        .filter(Boolean);

    const projectCards = document.querySelectorAll(".project-card");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const filterStatus = document.getElementById("filterStatus");
    const reveals = document.querySelectorAll(".reveal");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let navigationTarget = null;
    let navigationTimeout = null;
    let ticking = false;


    /* =====================================
       UTILITIES
       ===================================== */

    function headerHeight() {
        return header
            ? header.getBoundingClientRect().height
            : 70;
    }

    function scrollBehavior() {
        return reducedMotion.matches ? "instant" : "smooth";
    }

    function clearNavigation() {
        clearTimeout(navigationTimeout);
        navigationTimeout = null;
        navigationTarget = null;
    }

    function finishNavigation() {
        clearTimeout(navigationTimeout);

        navigationTimeout = setTimeout(() => {
            navigationTarget = null;
            navigationTimeout = null;
            requestUpdate();
        }, reducedMotion.matches ? 50 : 1000);
    }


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
            open
                ? "Close navigation menu"
                : "Open navigation menu"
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
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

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

        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 5;

        if (atBottom) {
            current = "contact";
        }

        setActiveSection(current);
    }


    /* =====================================
       NAVIGATION
       ===================================== */

    function navigateTo(id) {

        const section = document.getElementById(id);

        if (!section) return;

        clearTimeout(navigationTimeout);

        navigationTarget = id;
        setActiveSection(id);

        const targetTop = Math.max(
            0,
            window.scrollY +
            section.getBoundingClientRect().top -
            headerHeight() -
            15
        );

        window.scrollTo({
            top: targetTop,
            behavior: scrollBehavior()
        });

        history.replaceState(null, "", "#" + id);

        finishNavigation();
    }

    navLinks.forEach(link => {

        link.addEventListener("click", event => {

            const href = link.getAttribute("href");

            if (!href || !href.startsWith("#")) return;

            event.preventDefault();

            navigateTo(href.substring(1));
        });

    });


    /* =====================================
       BACK TO HOME
       ===================================== */

    function goToTop() {

        clearTimeout(navigationTimeout);

        navigationTarget = "top";

        setActiveSection("");
        setMenu(false);

        window.scrollTo({
            top: 0,
            behavior: scrollBehavior()
        });

        history.replaceState(
            null,
            "",
            window.location.pathname + window.location.search
        );

        finishNavigation();
    }

    if (logo) {

        logo.addEventListener("click", event => {

            if (logo.getAttribute("href") !== "#home") {
                return;
            }

            event.preventDefault();
            goToTop();

        });

    }

    if (backToTop) {
        backToTop.addEventListener("click", goToTop);
    }


    /* =====================================
       CANCEL AUTOMATIC NAVIGATION
       ===================================== */

    function cancelNavigation() {

        if (navigationTarget === null) return;

        clearNavigation();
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

    projectCards.forEach(card => {

        const projectHeader = card.querySelector(
            ".project-header"
        );

        const projectContent = card.querySelector(
            ".project-content"
        );

        if (!projectHeader || !projectContent) return;

        projectHeader.addEventListener("click", () => {

            const open = card.classList.toggle("open");

            projectHeader.setAttribute(
                "aria-expanded",
                String(open)
            );

            requestUpdate();
        });

    });


    /* =====================================
       PROJECT FILTERS
       ===================================== */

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

            applyFilter(button.dataset.filter || "all");

        });

    });


    /* =====================================
       BACK TO TOP VISIBILITY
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


    /* =====================================
       REVEAL ANIMATIONS
       ===================================== */

    function revealElements() {

        reveals.forEach(element => {

            if (element.classList.contains("active")) {
                return;
            }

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

    const activeFilter = document.querySelector(
        ".filter-btn.active"
    );

    applyFilter(
        activeFilter?.dataset.filter || "all"
    );

    requestUpdate();

});