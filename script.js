const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-menu a, .nav-link");

const closeMenu = () => {
    if (navMenu) {
        navMenu.classList.remove("active");
    }

    if (menuToggle) {
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }
};

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = navMenu.classList.toggle("active");
        menuToggle.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
        const target = e.target;
        if (!navMenu.contains(target) && !menuToggle.contains(target)) {
            closeMenu();
        }
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            closeMenu();
        });
    });
}

window.addEventListener("scroll", () => {
    let current = "";
    const sections = document.querySelectorAll("section");

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href")?.slice(1) === current) {
            link.classList.add("active");
        }
    });
});

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const submitButton = contactForm.querySelector("button[type='submit']");
        if (!submitButton) {
            contactForm.reset();
            return;
        }

        const originalText = submitButton.textContent;
        submitButton.textContent = "✓ Message Sent!";
        submitButton.style.animation = "pulse 0.6s ease";

        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.style.animation = "none";
        }, 2000);

        contactForm.reset();
    });
}

const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

const animateElements = document.querySelectorAll(".project-card, .cert-card, .skill-card, .timeline-content");
animateElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 992) {
        closeMenu();
    }
});

const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.1)";
            navbar.style.animation = "slideDown 0.3s ease";
        } else {
            navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.05)";
        }
    }
});

const certificationSlider = document.getElementById("certSlider");
if (certificationSlider) {
    window.slideLeft = () => {
        certificationSlider.scrollBy({ left: -350, behavior: "smooth" });
    };

    window.slideRight = () => {
        certificationSlider.scrollBy({ left: 350, behavior: "smooth" });
    };

    setInterval(() => {
        certificationSlider.scrollBy({ left: 350, behavior: "smooth" });

        if (certificationSlider.scrollLeft + certificationSlider.clientWidth >= certificationSlider.scrollWidth - 10) {
            certificationSlider.scrollTo({ left: 0, behavior: "smooth" });
        }
    }, 4000);
}

const projectSlider = document.getElementById("projectSlider");
if (projectSlider) {
    window.projectSlideLeft = () => {
        projectSlider.scrollBy({ left: -400, behavior: "smooth" });
    };

    window.projectSlideRight = () => {
        projectSlider.scrollBy({ left: 400, behavior: "smooth" });
    };

    setInterval(() => {
        projectSlider.scrollBy({ left: 400, behavior: "smooth" });

        if (projectSlider.scrollLeft + projectSlider.clientWidth >= projectSlider.scrollWidth - 10) {
            projectSlider.scrollTo({ left: 0, behavior: "smooth" });
        }
    }, 5000);
}

const achievementsSlider = document.getElementById("slider");
if (achievementsSlider) {
    window.slide = (direction) => {
        const card = achievementsSlider.querySelector(".achievement-card");
        if (!card) {
            return;
        }

        const cardWidth = card.offsetWidth + 20;
        achievementsSlider.scrollLeft += direction * cardWidth;
    };

    setInterval(() => {
        const card = achievementsSlider.querySelector(".achievement-card");
        if (!card) {
            return;
        }

        const cardWidth = card.offsetWidth + 20;

        if (achievementsSlider.scrollLeft + achievementsSlider.clientWidth >= achievementsSlider.scrollWidth) {
            achievementsSlider.scrollTo({ left: 0, behavior: "smooth" });
        } else {
            achievementsSlider.scrollBy({ left: cardWidth, behavior: "smooth" });
        }
    }, 3000);
}

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

window.openModal = (card) => {
    if (!modal || !modalImg || !modalTitle || !modalText) {
        return;
    }

    modal.style.display = "flex";
    modalImg.src = card.querySelector("img").src;
    modalTitle.innerText = card.querySelector("h3").innerText;
    modalText.innerText = card.querySelector("p").innerText;
};

window.closeModal = () => {
    if (modal) {
        modal.style.display = "none";
    }
};
