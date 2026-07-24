const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const themeToggle = document.getElementById("themeToggle");
const navLinks = document.querySelectorAll(".nav-link");
const backToTop = document.getElementById("backToTop");
const contactForm = document.getElementById("contactForm");

function updateMenuState(isOpen) {
    if (!menuToggle) return;
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    const icon = menuToggle.querySelector("i");
    if (!icon) return;

    icon.classList.toggle("fa-bars", !isOpen);
    icon.classList.toggle("fa-xmark", isOpen);
}

menuToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    updateMenuState(isOpen);
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        updateMenuState(false);
    });
});

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-mode", isDark);

    const icon = themeToggle?.querySelector("i");
    if (!icon) return;

    icon.classList.toggle("fa-sun", isDark);
    icon.classList.toggle("fa-moon", !isDark);
}

function toggleTheme() {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    applyTheme(isDark ? "dark" : "light");
}

themeToggle?.addEventListener("click", toggleTheme);

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

function setActiveNavLink() {
    let currentSection = "";

    document.querySelectorAll("section[id]").forEach((section) => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );
    });
}

function handleScroll() {
    setActiveNavLink();

    if (!backToTop) return;
    const shouldShow = window.scrollY > 400;
    backToTop.classList.toggle("show", shouldShow);
}

window.addEventListener("scroll", handleScroll);

backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    alert(
        "Thank you for your message! This demo contact form is not connected to a backend yet. Please send your request via email to nathaliepareja0725@gmail.com."
    );
    contactForm.reset();
});



// =========================================
// BACK TO TOP
// =========================================

const backToTop =
    document.getElementById(
        "backToTop"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 500
        ) {

            backToTop.classList.add(
                "show"
            );

        } else {

            backToTop.classList.remove(
                "show"
            );

        }

    }
);


backToTop.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);


// =========================================
// CONTACT FORM
// =========================================

const contactForm =
    document.getElementById(
        "contactForm"
    );


contactForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            document.getElementById(
                "name"
            ).value;


        alert(
            `Thank you, ${name}! Your message has been received. I will get back to you as soon as possible.`
        );


        contactForm.reset();

    }
);