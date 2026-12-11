
/* =========================================
   NEXORA - PREMIUM SOFTWARE HOUSE WEBSITE
   Main JavaScript
========================================= */


/* ---------- SELECT ELEMENTS ---------- */

const header = document.querySelector(".header");

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

const navItems = document.querySelectorAll(".nav-links a");

const revealElements = document.querySelectorAll(
    ".service-card, .project-card, .process-card, .about-content, .about-visual, .section-heading"
);


/* ---------- MOBILE NAVIGATION ---------- */

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.textContent = isOpen ? "×" : "☰";

    });


    // Close menu after clicking a link

    navItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("open");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });


    // Close menu using Escape

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navLinks.classList.remove("open");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


/* ---------- HEADER SCROLL EFFECT ---------- */

function updateHeader() {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateHeader);

updateHeader();


/* ---------- CURRENT YEAR ---------- */

const yearElement = document.querySelector("#year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* ---------- FAQ ACCORDION ---------- */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {

    const question = item.querySelector(".faq-question");

    const answer = item.querySelector(".faq-answer");

    if (!question || !answer) return;

    question.addEventListener("click", function () {

        const isActive = item.classList.contains("active");

        // Close all other questions

        faqItems.forEach(function (otherItem) {

            otherItem.classList.remove("active");

            const otherAnswer = otherItem.querySelector(
                ".faq-answer"
            );

            const otherQuestion = otherItem.querySelector(
                ".faq-question"
            );

            if (otherAnswer) {
                otherAnswer.style.maxHeight = null;
            }

            if (otherQuestion) {
                otherQuestion.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }

        });


        // Open selected question

        if (!isActive) {

            item.classList.add("active");

            answer.style.maxHeight =
                answer.scrollHeight + "px";

            question.setAttribute(
                "aria-expanded",
                "true"
            );

        }

    });

});


/* ---------- SCROLL REVEAL ANIMATION ---------- */

revealElements.forEach(function (element) {

    element.classList.add("hidden-element");

});


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show-element"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("show-element");

    });

}


/* ---------- ACTIVE NAVIGATION ---------- */

const pageSections = document.querySelectorAll(
    "section[id]"
);


function updateActiveNavigation() {

    let currentSection = "";

    pageSections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navItems.forEach(function (link) {

        link.classList.remove("active");

        const linkTarget = link.getAttribute("href");

        if (linkTarget === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);

updateActiveNavigation();


/* ---------- CONTACT FORM ---------- */

const contactForm = document.querySelector(".contact-form");

const formMessage = document.querySelector(".form-message");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();


        // Get form values

        const name = contactForm.querySelector(
            '[name="name"]'
        );

        const email = contactForm.querySelector(
            '[name="email"]'
        );

        const subject = contactForm.querySelector(
            '[name="subject"]'
        );

        const message = contactForm.querySelector(
            '[name="message"]'
        );


        // Check required fields

        if (
            !name ||
            !email ||
            !message ||
            !name.value.trim() ||
            !email.value.trim() ||
            !message.value.trim()
        ) {

            showFormMessage(
                "Please complete all required fields.",
                true
            );

            return;

        }


        // Validate email

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {

            showFormMessage(
                "Please enter a valid email address.",
                true
            );

            email.focus();

            return;

        }


        // Prepare email

        const businessEmail = "hello@nexora.example";

        const emailSubject = encodeURIComponent(
            subject && subject.value.trim()
                ? subject.value.trim()
                : "New Website Inquiry"
        );

        const emailBody = encodeURIComponent(

            "Name: " + name.value.trim() + "\n" +

            "Email: " + email.value.trim() + "\n\n" +

            "Message:\n" + message.value.trim()

        );


        const mailtoLink =
            "mailto:" +
            businessEmail +
            "?subject=" +
            emailSubject +
            "&body=" +
            emailBody;


        showFormMessage(
            "Opening your email application..."
        );


        // Open the visitor's email application

        window.location.href = mailtoLink;

    });

}


/* ---------- FORM MESSAGE ---------- */

function showFormMessage(message, isError = false) {

    if (!formMessage) return;

    formMessage.textContent = message;

    formMessage.style.color = isError
        ? "#f87171"
        : "#22d3ee";

}


/* ---------- SMOOTH SCROLL ---------- */

document.querySelectorAll('a[href^="#"]').forEach(
    function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement =
                document.querySelector(targetId);

            if (!targetElement) return;

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    }
);


/* ---------- BUTTON INTERACTION ---------- */

const actionButtons = document.querySelectorAll(
    "[data-scroll]"
);

actionButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const targetSelector =
            button.getAttribute("data-scroll");

        const target = document.querySelector(
            targetSelector
        );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* ---------- PAGE LOADED ---------- */

window.addEventListener("load", function () {

    document.body.classList.add("page-loaded");

    updateHeader();

    updateActiveNavigation();

});


/* ---------- CONSOLE BRANDING ---------- */

console.log(
    "%c NEXORA ",
    "background: #8b5cf6; color: white; font-size: 25px; font-weight: bold; padding: 10px;"
);

console.log(
    "Digital Solutions. Built for Growth."
);
