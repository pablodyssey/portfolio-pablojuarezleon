document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.getElementById("projectHamburger");
    const mobileMenu = document.getElementById("projectMobileMenu");
    const backToTop = document.getElementById("backToTop");

    const desktopLinks = document.querySelectorAll(".project-nav-link");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link");
    const allLinks = [...desktopLinks, ...mobileLinks];

    const sections = [...document.querySelectorAll("main section[id]")];
    const desktopBreakpoint = 1100;

    // MOBILE MENU
    function setMenuOpen(open) {
        if (!hamburger || !mobileMenu) return;

        mobileMenu.classList.toggle("open", open);
        mobileMenu.inert = !open;
        hamburger.setAttribute("aria-expanded", String(open));
        hamburger.setAttribute(
            "aria-label",
            open ? "Close navigation menu" : "Open navigation menu"
        );

        document.body.classList.toggle("menu-open", open);
    }

    hamburger?.addEventListener("click", () => {
        setMenuOpen(!mobileMenu.classList.contains("open"));
    });

    // CLOSE MENU WHEN SELECTING A SECTION
    mobileLinks.forEach(link => {
        link.addEventListener("click", () => setMenuOpen(false));
    });

    // CLOSE MENU WITH ESCAPE
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && mobileMenu?.classList.contains("open")) {
            setMenuOpen(false);
            hamburger?.focus();
        }
    });

    // CLOSE MENU WHEN SWITCHING TO DESKTOP
    window.addEventListener("resize", () => {
        if (window.innerWidth > desktopBreakpoint) {
            setMenuOpen(false);
        }
    });

    // ACTIVE SECTION
    function updateActiveSection() {
        let activeId = "";

        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            if (section.offsetTop <= scrollPosition) {
                activeId = section.id;
            }
        });

        allLinks.forEach(link => {
            const isActive = link.getAttribute("href") === `#${activeId}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    // BACK TO TOP
    function updateBackToTop() {
        if (!backToTop) return;

        const visible = window.scrollY > 400;

        backToTop.classList.toggle("visible", visible);
        backToTop.tabIndex = visible ? 0 : -1;
    }

    backToTop?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth"
        });
    });

    // OPTIMIZED SCROLL HANDLING
    let ticking = false;

    function onScroll() {
        if (ticking) return;

        ticking = true;

        requestAnimationFrame(() => {
            updateActiveSection();
            updateBackToTop();
            ticking = false;
        });
    }

    window.addEventListener("scroll", onScroll, { passive: true });

    // INITIAL STATE
    setMenuOpen(false);
    updateActiveSection();
    updateBackToTop();
});