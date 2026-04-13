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