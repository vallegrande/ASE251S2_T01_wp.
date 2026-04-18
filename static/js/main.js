/* ==========================================
1. NAVBAR (Scroll & Hover)
   ========================================== */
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
        navbar.style.transform = "translateY(-100%)";
        navbar.classList.add("kawsay-nav-hovered");
        requestAnimationFrame(() => {
            navbar.style.transform = "translateY(0)";
        });
    }
});

navbar.addEventListener("mouseleave", function () {
    navbar.classList.remove("kawsay-nav-hovered");
});


/* ==========================================
2. ANIMACIÓN COSECHA (Intersection Observer)
   ========================================== */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animación de filas principales
            setTimeout(() => document.getElementById('row1')?.classList.add('visible'), 200);
            setTimeout(() => document.getElementById('row2')?.classList.add('visible'), 400);
            setTimeout(() => document.getElementById('row3')?.classList.add('visible'), 600);
            
            // Animación de elementos específicos (s1, s2, s3)
            const elements = [
                ['s1_1', 600], ['s1_2', 700], ['s1_3', 800], ['s1_4', 900], ['s1_5', 1000],
                ['s2_1', 800], ['s2_2', 900], ['s2_3', 1000],
                ['s3_1', 900]
            ];

            elements.forEach(([id, delay]) => {
                setTimeout(() => document.getElementById(id)?.classList.add('visible'), delay);
            });

            observer.disconnect(); // Se ejecuta una sola vez
        }
    });
}, { threshold: 0.3 });

const cosecha = document.getElementById('row1');
if (cosecha) observer.observe(cosecha);


/* ==========================================
3. CARRUSEL INFINITO
   ========================================== */
const trackEl = document.getElementById('carruselTrack');
let posicion = 0;
const velocidad = 0.1;
const anchoSlide = 33.333;
const totalFotos = 5;

// Clonar slides para loop infinito
if (trackEl) {
    const slides = trackEl.innerHTML;
    trackEl.innerHTML = slides + slides + slides;
}

// Lógica de movimiento automático
function moverSuave() {
    if (!trackEl) return;
    posicion += velocidad;
    if (posicion >= totalFotos * anchoSlide) posicion = 0;
    trackEl.style.transition = 'none';
    trackEl.style.transform = `translateX(-${posicion}%)`;
    requestAnimationFrame(moverSuave);
}

moverSuave();

// Controles manuales
function moverCarrusel(direccion) {
    posicion += direccion * anchoSlide;
    if (posicion < 0) posicion = (totalFotos - 1) * anchoSlide;
    if (posicion >= totalFotos * anchoSlide) posicion = 0;
}

// Generación de indicadores (Dots)
const dotsContainer = document.getElementById('carruselDots');
if (dotsContainer) {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalFotos; i++) {
        const dot = document.createElement('div');
        dot.classList.add('carrusel-dot');
        if (i === 0) dot.classList.add('active');
        dotsContainer.appendChild(dot);
    }
}
// === REVEAL AL SCROLL ===
const reveals = document.querySelectorAll('.reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

reveals.forEach(el => revealObserver.observe(el));