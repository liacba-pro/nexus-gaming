// CARRUSEL

const slides = document.querySelectorAll('.hero-carrusel2');
const puntos = document.querySelectorAll('.pto');

let slideActual = 0;
let intervalo;

// Cambiar de imagen

function cambiarSlide(numero) {

    // Quitar active de la imagen actual

    slides[slideActual].classList.remove('active');
    puntos[slideActual].classList.remove('active');

    // Cambiar al nuevo slide

    slideActual = numero;

    // Activar nueva imagen y punto

    slides[slideActual].classList.add('active');
    puntos[slideActual].classList.add('active');
}

// Pasar a la siguiente imagen

function siguienteSlide() {

    let siguiente = slideActual + 1;

    if (siguiente >= slides.length) {
        siguiente = 0;
    }

    cambiarSlide(siguiente);
}

// Iniciar el carrusel

function iniciarCarrusel() {

    intervalo = setInterval(() => {
        siguienteSlide();
    }, 3000);
}

// Click en los puntos

puntos.forEach((punto) => {

    punto.addEventListener('click', () => {

        const numero = Number(punto.dataset.slide);

        cambiarSlide(numero);

        // Reiniciar los 3 segundos

        clearInterval(intervalo);
        iniciarCarrusel();
    });

});

// Iniciar automáticamente

iniciarCarrusel();


// BOTON HAMBURGUESA

const menuHamburguesa = document.getElementById("menu-hamburguesa");
const sectionList = document.querySelector(".section-list");
const menuLinks = document.querySelectorAll(".section-list a");

menuHamburguesa.addEventListener("click", () => {

    sectionList.classList.toggle("active");

    if (sectionList.classList.contains("active")) {
        menuHamburguesa.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuHamburguesa.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

});

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        sectionList.classList.remove("active");

        menuHamburguesa.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});

// FEATURES

const featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach((card) => {
    card.addEventListener("click", () => {
        card.classList.toggle("active");
    });
});
























