document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.getElementById("projectHamburger");
    const mobileMenu = document.getElementById("projectMobileMenu");
    const backToTop = document.getElementById("backToTop");

    const links = document.querySelectorAll(".project-nav-link, .mobile-nav-link");
    const sections = [...document.querySelectorAll("main section[id]")];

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

    document.querySelectorAll(".mobile-nav-link").forEach(link => {
        link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            setMenuOpen(false);
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 1100) {
            setMenuOpen(false);
        }
    });

    function updateActiveSection() {
        let activeId = "";
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            if (section.offsetTop <= scrollPosition) {
                activeId = section.id;
            }
        });

        links.forEach(link => {
            const active = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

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

    setMenuOpen(false);
    updateActiveSection();
    updateBackToTop();
});