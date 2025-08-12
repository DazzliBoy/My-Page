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
const loadingMsg = document.createElement("div");

loadingMsg.id = "form-loading";
loadingMsg.className = "mt-6 text-blue-600 dark:text-blue-400 font-semibold text-center animate-pulse";
loadingMsg.setAttribute("data-es", "⏳ Enviando...");
loadingMsg.setAttribute("data-en", "⏳ Sending...");
loadingMsg.textContent = loadingMsg.getAttribute(`data-${currentLang}`);
form.parentNode.insertBefore(loadingMsg, form.nextSibling);
loadingMsg.classList.add("hidden");

if (form && successMsg) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        loadingMsg.textContent = loadingMsg.getAttribute(`data-${currentLang}`);
        loadingMsg.classList.remove("hidden");
        successMsg.classList.add("hidden");

        const formData = new FormData(form);

        fetch(form.action, {
            method: "POST",
            body: formData,
            headers: {
                Accept: "application/json"
            }
        })
            .then(response => {
                loadingMsg.classList.add("hidden");

                if (response.ok) {
                    form.reset();
                    successMsg.textContent = successMsg.getAttribute(`data-${currentLang}`);
                    successMsg.classList.remove("hidden");
                    successMsg.classList.add("animate-fade-in");

                    setTimeout(() => {
                        successMsg.classList.add("hidden");
                    }, 4000);
                } else {
                    alert("❌ Hubo un error al enviar el mensaje.");
                }
            })
            .catch(error => {
                loadingMsg.classList.add("hidden");
                console.error("Error al enviar el formulario:", error);
                alert("❌ No se pudo enviar el mensaje. Intenta más tarde.");
            });
    });
}
