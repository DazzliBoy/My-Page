// 🌙 Modo oscuro persistente con ícono dinámico
const darkToggle = document.getElementById("dark-mode-toggle");
const root = document.documentElement;

function updateThemeIcon() {
    darkToggle.textContent = root.classList.contains("dark") ? "🌙" : "🌞";
}

// 🌐 Idioma dinámico
const langToggle = document.getElementById("lang-toggle");
let currentLang = localStorage.lang || "es";

// Actualiza textos visibles
function updateLanguage(lang) {
    document.querySelectorAll("[data-es]").forEach(el => {
        el.textContent = el.getAttribute(`data-${lang}`);
    });
    updatePlaceholders(lang);
    langToggle.textContent = lang === "es" ? "🌐 ES" : "🌐 EN";
    localStorage.lang = lang;
}

// Actualiza placeholders
function updatePlaceholders(lang) {
    document.querySelectorAll("[data-es-placeholder]").forEach(el => {
        el.placeholder = el.getAttribute(`data-${lang}-placeholder`);
    });
}

// Inicializar idioma al cargar
updateLanguage(currentLang);

// Alternar idioma al hacer clic
langToggle.addEventListener("click", () => {
    currentLang = currentLang === "es" ? "en" : "es";
    updateLanguage(currentLang);
});

// Aplicar tema guardado al cargar
if (localStorage.theme === "dark") {
    root.classList.add("dark");
} else {
    root.classList.remove("dark");
}
updateThemeIcon();

// Alternar tema al hacer clic
darkToggle.addEventListener("click", () => {
    root.classList.toggle("dark");
    localStorage.theme = root.classList.contains("dark") ? "dark" : "light";
    updateThemeIcon();
});

// 📱 Menú móvil toggle
const toggleMenu = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
toggleMenu.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
    mobileMenu.classList.toggle("opacity-0");
});

// ✅ Cierre automático del menú móvil al hacer clic en un enlace
mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.add("opacity-0");
    });
});

// 🎬 Animación de entrada para el header
document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");
    header.style.opacity = "0";
    header.style.transform = "translateY(-20px)";
    setTimeout(() => {
        header.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        header.style.opacity = "1";
        header.style.transform = "translateY(0)";
    }, 100);
});

// ✨ Inicializar AOS para animaciones en secciones
AOS.init({
    duration: 800,
    once: true,
    offset: 100,
});

// 🧭 Swiper carrusel
const swiper = new Swiper('.swiper', {
    slidesPerView: 2,
    spaceBetween: 20,
    loop: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        640: { slidesPerView: 3 },
        768: { slidesPerView: 4 },
        1024: { slidesPerView: 6 },
    },
});

// 📩 Confirmación visual al enviar formulario
const form = document.querySelector("form");
const successMsg = document.getElementById("form-success");

if (form && successMsg) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        // Simula envío (puedes reemplazar con fetch si usas AJAX)
        setTimeout(() => {
            form.reset();
            successMsg.textContent = successMsg.getAttribute(`data-${currentLang}`);
            successMsg.classList.remove("hidden");
            successMsg.classList.add("animate-fade-in");

            setTimeout(() => {
                successMsg.classList.add("hidden");
            }, 4000);
        }, 1000);
    });
}
