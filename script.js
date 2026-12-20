function toggleMenu() {
    document.querySelector(".menu").classList.toggle("active");
}

function toggleProject(header) {
    const card = header.parentElement;
    card.classList.toggle("open");
}
function toggleMenu() {
    document.getElementById("sideMenu").classList.toggle("open");
}
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        // Quitar activo de todos
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        projectCards.forEach(card => {
            if (filter === "all") {
                card.style.display = "block";
            } else {
                if (card.classList.contains(filter)) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            }
        });
    });
});

/* Marcar activo al hacer clic */
document.querySelectorAll('.menu a, .side-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelectorAll('.menu a, .side-menu a')
            .forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

/* Marcar activo según scroll */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll('.menu a, .side-menu a');

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const top = window.scrollY;
        const offset = section.offsetTop - 150;
        const height = section.offsetHeight;

        if (top >= offset && top < offset + height) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {

    reveals.forEach(element => {

        const top = element.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            element.classList.add("active");
        }

    });

});