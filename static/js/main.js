const navbar = document.getElementById("navbar");

// Estado 3: scroll
window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        navbar.classList.add("kawsay-nav-scrolled");
        navbar.classList.remove("kawsay-nav-hovered");
    } else {
        navbar.classList.remove("kawsay-nav-scrolled");
    }
});

// Estado 2: hover
navbar.addEventListener("mouseenter", function () {
    if (!navbar.classList.contains("kawsay-nav-scrolled")) {
        navbar.classList.add("kawsay-nav-hovered");
    }
});

navbar.addEventListener("mouseleave", function () {
    navbar.classList.remove("kawsay-nav-hovered");
});
// === ANIMACION COSECHA ===
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setTimeout(() => document.getElementById('row1')?.classList.add('visible'), 200);
            setTimeout(() => document.getElementById('row2')?.classList.add('visible'), 400);
            setTimeout(() => document.getElementById('row3')?.classList.add('visible'), 600);
            [['s1_1',600],['s1_2',700],['s1_3',800],['s1_4',900],['s1_5',1000],
            ['s2_1',800],['s2_2',900],['s2_3',1000],
            ['s3_1',900]].forEach(([id, delay]) => {
                setTimeout(() => document.getElementById(id)?.classList.add('visible'), delay);
            });
            observer.disconnect();
        }
    });
}, { threshold: 0.3 });

const cosecha = document.getElementById('row1');
if (cosecha) observer.observe(cosecha);