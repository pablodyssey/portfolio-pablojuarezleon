/* =========================================
   LA PARADOJA DEL ESPEJO / JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================
       ELEMENTS
       ===================================== */

    const hamburger = document.getElementById("projectHamburger");
    const mobileMenu = document.getElementById("projectMobileMenu");
    const header = document.querySelector(".project-navbar");
    const backToTop = document.getElementById("backToTop");

    const navLinks = document.querySelectorAll(
        ".project-nav-link, .mobile-nav-link"
    );

    const sections = [
        "overview",
        "story",
        "jam",
        "mechanics",
        "levels",
        "modeling",
        "original",
        "postjam",
        "characters",
        "animations",
        "improvements",
        "comparison",
        "showcase"
    ]
        .map(id => document.getElementById(id))
        .filter(Boolean);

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
        }, reducedMotion.matches ? 50 : 850);
    }

    /* =====================================
       MOBILE MENU
       ===================================== */

    function setMobileMenu(open) {
        if (!hamburger || !mobileMenu) return;

        mobileMenu.classList.toggle("open", open);
        mobileMenu.inert = !open;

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

    if (hamburger && mobileMenu) {
        hamburger.addEventListener("click", () => {
            setMobileMenu(
                !mobileMenu.classList.contains("open")
            );
        });

        document.addEventListener("click", event => {
            if (
                mobileMenu.classList.contains("open") &&
                !mobileMenu.contains(event.target) &&
                !hamburger.contains(event.target)
            ) {
                setMobileMenu(false);
            }
        });
    }

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            setMobileMenu(false);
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

    function updateActiveSection() {
        if (navigationTarget !== null) return;

        const detectionLine = headerHeight() + 30;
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
            current = "showcase";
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

        const targetTop = Math.max(
            0,
            window.scrollY +
            section.getBoundingClientRect().top -
            headerHeight() -
            12
        );

        window.scrollTo({
            top: targetTop,
            behavior: scrollBehavior()
        });

        history.replaceState(
            null,
            "",
            "#" + id
        );

        finishNavigation();
    }

    navLinks.forEach(link => {
        link.addEventListener("click", event => {
            const href = link.getAttribute("href");

            if (!href || !href.startsWith("#")) return;

            event.preventDefault();

            setMobileMenu(false);
            navigateTo(href.substring(1));
        });
    });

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
       BACK TO TOP
       ===================================== */

    function goToTop() {
        clearTimeout(navigationTimeout);

        navigationTarget = "top";
        setActiveSection("");
        setMobileMenu(false);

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
        backToTop.addEventListener("click", goToTop);
    }

    /* =====================================
       SCROLL UPDATES
       ===================================== */

    function requestUpdate() {
        if (ticking) return;

        ticking = true;

        requestAnimationFrame(() => {
            updateActiveSection();
            updateBackToTop();
            ticking = false;
        });
    }

    window.addEventListener(
        "scroll",
        requestUpdate,
        { passive: true }
    );

    window.addEventListener("resize", () => {
        if (window.innerWidth > 1100) {
            setMobileMenu(false);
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