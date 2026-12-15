
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // MODE SOMBRE / MODE CLAIR
    // =====================================

    const themeButton = document.createElement("button");
    themeButton.className = "theme-button";
    themeButton.setAttribute("aria-label", "Changer de thème");
    themeButton.textContent = "☀️";

    document.querySelector(".navbar").appendChild(themeButton);

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        themeButton.textContent = "🌙";
    }

    themeButton.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        const isLight = document.body.classList.contains("light-mode");

        themeButton.textContent = isLight ? "🌙" : "☀️";

        localStorage.setItem(
            "portfolio-theme",
            isLight ? "light" : "dark"
        );
    });


    // =====================================
    // COMPTEUR DE VISITES
    // =====================================

    let visits = Number(localStorage.getItem("portfolio-visits")) || 0;

    visits++;

    localStorage.setItem("portfolio-visits", visits);

    const visitCounter = document.createElement("p");
    visitCounter.className = "visit-counter";
    visitCounter.textContent = `👀 ${visits} visites sur ce navigateur`;

    document.querySelector(".footer-content").appendChild(visitCounter);


    // =====================================
    // FILTRAGE DES PROJETS
    // =====================================

    const projectsContainer = document.querySelector(".projects-grid");
    const projects = Array.from(
        projectsContainer.querySelectorAll(".project-card")
    );

    const filtersContainer = document.createElement("div");
    filtersContainer.className = "project-filters";

    const categories = ["Tous", ...new Set(
        projects.map(project =>
            project.querySelector(".project-category").textContent.trim()
        )
    )];

    categories.forEach(category => {
        const button = document.createElement("button");

        button.textContent = category;
        button.className = "filter-button";

        if (category === "Tous") {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            document.querySelectorAll(".filter-button").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            projects.forEach(project => {
                const projectCategory = project.querySelector(
                    ".project-category"
                ).textContent.trim();

                project.style.display =
                    category === "Tous" || projectCategory === category
                        ? ""
                        : "none";
            });

            currentIndex = 0;
            updateCarousel();
        });

        filtersContainer.appendChild(button);
    });

    projectsContainer.parentElement.insertBefore(
        filtersContainer,
        projectsContainer
    );


    // =====================================
    // CARROUSEL DE PROJETS
    // =====================================

    const carouselControls = document.createElement("div");
    carouselControls.className = "carousel-controls";

    const previousButton = document.createElement("button");
    previousButton.textContent = "← Précédent";
    previousButton.className = "carousel-button";

    const nextButton = document.createElement("button");
    nextButton.textContent = "Suivant →";
    nextButton.className = "carousel-button";

    const carouselPosition = document.createElement("span");
    carouselPosition.className = "carousel-position";

    carouselControls.append(
        previousButton,
        carouselPosition,
        nextButton
    );

    projectsContainer.after(carouselControls);

    let currentIndex = 0;

    function getVisibleProjects() {
        return projects.filter(project => project.style.display !== "none");
    }

    function updateCarousel() {
        const visibleProjects = getVisibleProjects();
        const total = visibleProjects.length;

        if (total === 0) {
            carouselPosition.textContent = "Aucun projet";
            previousButton.disabled = true;
            nextButton.disabled = true;
            return;
        }

        if (currentIndex >= total) {
            currentIndex = 0;
        }

        projects.forEach(project => {
            project.classList.remove("carousel-active");
        });

        visibleProjects[currentIndex].classList.add("carousel-active");

        carouselPosition.textContent = `${currentIndex + 1} / ${total}`;

        previousButton.disabled = total <= 1;
        nextButton.disabled = total <= 1;
    }

    previousButton.addEventListener("click", () => {
        const total = getVisibleProjects().length;

        if (total > 0) {
            currentIndex = (currentIndex - 1 + total) % total;
            updateCarousel();
        }
    });

    nextButton.addEventListener("click", () => {
        const total = getVisibleProjects().length;

        if (total > 0) {
            currentIndex = (currentIndex + 1) % total;
            updateCarousel();
        }
    });

    updateCarousel();


    // =====================================
    // ANIMATIONS D'APPARITION
    // =====================================

    const animatedElements = document.querySelectorAll(
        ".section-heading, .about-card, .skill-card, .project-card, .contact-content"
    );

    animatedElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        animatedElements.forEach(element => {
            element.classList.add("visible");
        });
    }

});

    // =====================================
    // FORMULAIRE DE CONTACT
    // =====================================

    const contactForm = document.querySelector("#contact-form");

    if (contactForm) {

        const fields = {
            name: document.querySelector("#name"),
            email: document.querySelector("#email"),
            subject: document.querySelector("#subject"),
            message: document.querySelector("#message")
        };

        const status = document.querySelector("#form-status");
        const submitButton = contactForm.querySelector(".submit-button");

        // Validation de chaque champ
        function validateField(field) {
            const value = field.value.trim();
            const errorElement = document.querySelector(`#${field.id}-error`);

            let error = "";

            if (value === "") {
                error = "Ce champ est obligatoire.";
            } else if (field.id === "name" && value.length < 2) {
                error = "Le nom doit contenir au moins 2 caractères.";
            } else if (
                field.id === "email" &&
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
            ) {
                error = "Veuillez entrer une adresse email valide.";
            } else if (field.id === "subject" && value.length < 3) {
                error = "Le sujet doit contenir au moins 3 caractères.";
            } else if (field.id === "message" && value.length < 10) {
                error = "Le message doit contenir au moins 10 caractères.";
            }

            errorElement.textContent = error;

            field.classList.toggle("invalid", error !== "");
            field.classList.toggle("valid", error === "" && value !== "");

            return error === "";
        }

        // Validation en temps réel
        Object.values(fields).forEach(field => {
            field.addEventListener("input", () => {
                validateField(field);
            });

            field.addEventListener("blur", () => {
                validateField(field);
            });
        });

        // Envoi du formulaire
        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            let formIsValid = true;

            Object.values(fields).forEach(field => {
                if (!validateField(field)) {
                    formIsValid = false;
                }
            });

            if (!formIsValid) {
                status.textContent = "Veuillez corriger les erreurs du formulaire.";
                status.className = "form-status error";
                return;
            }

            submitButton.disabled = true;
            submitButton.textContent = "Envoi en cours...";

            status.textContent = "";
            status.className = "form-status";

            try {
                const response = await fetch("/contact", {
                    method: "POST",
                    body: new URLSearchParams({
                        name: fields.name.value.trim(),
                        email: fields.email.value.trim(),
                        subject: fields.subject.value.trim(),
                        message: fields.message.value.trim(),
                        website: document.querySelector("#website").value
                    })
                });

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(result.message || "Une erreur est survenue.");
                }

                status.textContent = result.message;
                status.className = "form-status success";

                contactForm.reset();

                Object.values(fields).forEach(field => {
                    field.classList.remove("valid", "invalid");
                });

            } catch (error) {
                status.textContent = error.message;
                status.className = "form-status error";

            } finally {
                submitButton.disabled = false;
                submitButton.textContent = "Envoyer mon message ↗";
            }
        });
    }

// ======================================
// SYSTEME DE PROGRESSION NINJA
// ======================================

// Barème des récompenses
const XP_COMPETENCE = 50;
const XP_PROJET = 100;

// Compétences et projets du portfolio
const competencesNinja = [
    "Go",
    "HTML5",
    "CSS3",
    "JavaScript",

];

const projetsNinja = [
    "Push-swap",
    "Site API Go",
    "Portfolio"
];

// Calcul automatique de l'expérience
const xpCompetences = competencesNinja.length * XP_COMPETENCE;
const xpProjets = projetsNinja.length * XP_PROJET;

const totalXP = xpCompetences + xpProjets;

// Détermination du rang ninja
function determinerRang(xp) {
    if (xp >= 3000) {
        return "KAGE";
    } else if (xp >= 1500) {
        return "JONIN";
    } else if (xp >= 500) {
        return "CHUNIN";
    } else {
        return "GENIN";
    }
}

// Calcul du niveau
function determinerNiveau(xp) {
    return Math.floor(xp / 100) + 1;
}


// Affichage de la progression
function afficherProgressionNinja() {
    const elementXP = document.getElementById("ninja-xp");
    const elementNiveau = document.getElementById("ninja-level");
    const elementRang = document.getElementById("ninja-rank");
    const elementBarre = document.getElementById("ninja-xp-progress");

    if (!elementXP || !elementNiveau || !elementRang || !elementBarre) {
        return;
    }

    // Calcul du rang et du niveau
    const rang = determinerRang(totalXP);
    const niveau = determinerNiveau(totalXP);

    // Récupération de l'ancien rang
    const ancienRang = localStorage.getItem("ancien-rang-ninja");

    // Détection d'une montée de rang
    if (ancienRang && ancienRang !== rang) {
        const notification = document.getElementById("rank-notification");
        const nouveauRang = document.getElementById("new-rank-name");
        const carte = document.querySelector(".shinobi-card");

        if (notification && nouveauRang) {
            nouveauRang.textContent = rang;
            notification.classList.add("active");
        }

        if (carte) {
            carte.classList.add("rank-up-effect");

            setTimeout(() => {
                carte.classList.remove("rank-up-effect");
            }, 1500);
        }
    }

    // Sauvegarde du rang actuel
    localStorage.setItem("ancien-rang-ninja", rang);

    // Progression vers le prochain rang
    let prochainRang = 500;

    if (totalXP >= 1500) {
        prochainRang = 3000;
    } else if (totalXP >= 500) {
        prochainRang = 1500;
    }

    const xpDebutRang = rang === "GENIN" ? 0 :
        rang === "CHUNIN" ? 500 :
        rang === "JONIN" ? 1500 : 3000;

    const progression = rang === "KAGE"
    ? 100
    : totalXP === xpDebutRang
        ? 100
        : ((totalXP - xpDebutRang) / (prochainRang - xpDebutRang)) * 100;

    // Mise à jour de l'affichage
    elementXP.textContent = totalXP + " XP";
    elementNiveau.textContent = String(niveau).padStart(2, "0");
    elementRang.textContent = rang;
    elementBarre.style.width = progression + "%";
}

// Lancement du système
afficherProgressionNinja();
