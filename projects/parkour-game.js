/* =========================================
   PARKOUR GAME / NAVIGATION
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const hamburger = document.getElementById("projectHamburger");
    const mobileMenu = document.getElementById("projectMobileMenu");
    const header = document.querySelector(".project-navbar");
    const backToTop = document.getElementById("backToTop");

    const allLinks = document.querySelectorAll(
        ".project-nav-link, .mobile-nav-link"
    );

    const sections = [
        "overview",
        "showcase",
        "movement",
        "level-design",
        "weapons",
        "technical",
        "challenges"
    ].map(id => document.getElementById(id)).filter(Boolean);

    let navigationTarget = null;
    let navigationTimeout = null;
    let ticking = false;

    /* =====================================
       MOBILE MENU
       ===================================== */

    function setMobileMenu(open) {

        mobileMenu.classList.toggle("open", open);
        mobileMenu.inert = !open;

        hamburger.setAttribute("aria-expanded", String(open));

        hamburger.setAttribute(
            "aria-label",
            open ? "Close navigation menu" : "Open navigation menu"
        );

        hamburger.textContent = open ? "✕" : "☰";
    }

    hamburger.addEventListener("click", () => {
        setMobileMenu(!mobileMenu.classList.contains("open"));
    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            setMobileMenu(false);
        }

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

    /* =====================================
       ACTIVE NAVIGATION
       ===================================== */

    function setActiveSection(id) {

        allLinks.forEach(link => {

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

    function headerHeight() {
        return header.getBoundingClientRect().height;
    }

    function updateActiveSection() {

        ticking = false;

        if (navigationTarget) return;

        const line = headerHeight() + 30;

        let current = "";

        sections.forEach(section => {

            if (section.getBoundingClientRect().top <= line) {
                current = section.id;
            }

        });

        if (window.scrollY < 100) {
            current = "";
        }

        setActiveSection(current);
    }

    function requestUpdate() {

        if (!ticking) {

            ticking = true;

            requestAnimationFrame(updateActiveSection);

        }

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

// Mantener abierto el menú al seleccionar una sección.
// El usuario puede cerrarlo manualmente.

        const top = Math.max(
            0,
            window.scrollY +
            section.getBoundingClientRect().top -
            headerHeight() -
            12
        );

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top,
            behavior: reducedMotion ? "instant" : "smooth"
        });

        history.replaceState(null, "", "#" + id);

        navigationTimeout = setTimeout(() => {

            navigationTarget = null;

            requestUpdate();

        }, reducedMotion ? 50 : 850);
    }

    allLinks.forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            navigateTo(
                link.getAttribute("href").slice(1)
            );

        });

    });

    /* =====================================
       CANCEL NAVIGATION
       ===================================== */

    function cancelNavigation() {

        if (!navigationTarget) return;

        clearTimeout(navigationTimeout);

        navigationTarget = null;

        requestUpdate();
    }

    ["wheel", "touchstart"].forEach(type => {

        window.addEventListener(type, cancelNavigation, {
            passive: true
        });

    });

    window.addEventListener("keydown", event => {

        if ([
            "ArrowUp",
            "ArrowDown",
            "PageUp",
            "PageDown",
            "Home",
            "End"
        ].includes(event.key)) {

            cancelNavigation();

        }

    });

    /* =====================================
       BACK TO TOP BUTTON
       ===================================== */

    function updateBackToTop() {

        if (!backToTop) return;

        const visible = window.scrollY > 400;

        backToTop.classList.toggle("visible", visible);

        backToTop.tabIndex = visible ? 0 : -1;

    }

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            clearTimeout(navigationTimeout);

            navigationTarget = "top";

            setActiveSection("");
            setMobileMenu(false);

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
                window.location.pathname + window.location.search
            );

            navigationTimeout = setTimeout(() => {

                navigationTarget = null;

                requestUpdate();
                updateBackToTop();

            }, reducedMotion ? 50 : 850);

        });

    }

    /* =====================================
       SCROLL EVENTS
       ===================================== */

    window.addEventListener("scroll", () => {

        requestUpdate();
        updateBackToTop();

    }, {
        passive: true
    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 1100) {
            setMobileMenu(false);
        }

        cancelNavigation();

        requestUpdate();
        updateBackToTop();

    });

    /* =====================================
       INITIAL STATE
       ===================================== */

    if (window.location.hash) {

        const id = window.location.hash.slice(1);

        if (document.getElementById(id)) {
            setActiveSection(id);
        }

    }

    window.addEventListener("load", () => {

        requestUpdate();
        updateBackToTop();

    });

    requestUpdate();
    updateBackToTop();

});