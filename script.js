/* ============================
   MENÚ RESPONSIVE
   ============================ */

function toggleMenu() {
    const sideMenu = document.getElementById("sideMenu");
    const hamburger = document.querySelector(".hamburger");

    const isOpen = sideMenu.classList.toggle("open");

    hamburger.setAttribute("aria-expanded", String(isOpen));
}


/* Cerrar menú al seleccionar una sección */

document.querySelectorAll(".side-menu a").forEach(link => {

    link.addEventListener("click", () => {

        const sideMenu = document.getElementById("sideMenu");
        const hamburger = document.querySelector(".hamburger");

        sideMenu.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");

    });

});


/* ============================
   PROYECTOS DESPLEGABLES
   ============================ */

function toggleProject(header) {

    const card = header.closest(".project-card");

    card.classList.toggle("open");

}


/* ============================
   FILTROS DE PROYECTOS
   ============================ */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        projectCards.forEach(card => {

            const visible =
                filter === "all" ||
                card.classList.contains(filter);

            card.style.display = visible ? "" : "none";

        });

    });

});


/* ============================
   NAVEGACIÓN ACTIVA
   ============================ */

const navLinks = document.querySelectorAll(
    ".menu a, .side-menu a"
);

const sections = document.querySelectorAll("section[id]");

function updateActiveNavigation() {

    let current = "";

    sections.forEach(section => {

        const offset = section.offsetTop - 150;

        if (window.scrollY >= offset) {
            current = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation, {
    passive: true
});

window.addEventListener("load", updateActiveNavigation);


/* ============================
   ANIMACIONES AL HACER SCROLL
   ============================ */

const reveals = document.querySelectorAll(".reveal");

function revealElements() {

    reveals.forEach(element => {

        const top = element.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            element.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealElements, {
    passive: true
});

window.addEventListener("load", revealElements);

revealElements();


/* ============================
   CERRAR MENÚ CON ESCAPE
   ============================ */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        const sideMenu = document.getElementById("sideMenu");
        const hamburger = document.querySelector(".hamburger");

        sideMenu.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");

    }

});