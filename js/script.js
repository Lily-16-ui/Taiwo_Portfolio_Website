
// OPEN CERTIFICATE
function openCertificate(image) {
    const modal = document.getElementById("certificate-modal");
    const modalImage = document.getElementById("modal-certificate");

    modalImage.src = image.src;
    modal.classList.add("active");
}

// CLOSE CERTIFICATE
function closeCertificate() {
    const modal = document.getElementById("certificate-modal");
    const modalImage = document.getElementById("modal-certificate");

    modal.classList.remove("active");
    modalImage.src = "";
}

// CLOSE WHEN CLICKING OUTSIDE THE CERTIFICATE
document.getElementById("certificate-modal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeCertificate();
    }
});

// CLOSE WHEN PRESSING ESCAPE
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeCertificate();
    }
});
// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});
// CLOSE MENU AFTER SELECTING A SECTION

navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});

// LIGHT AND DARK MODE TOGGLE

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    const isLightMode = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLightMode ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isLightMode ? "Switch to dark mode" : "Switch to light mode"
    );

});

// CV PREVIEW FUNCTIONALITY


// CV PREVIEW FUNCTIONALITY

const cvModal = document.getElementById("cv-preview");
const cvButton = document.querySelector('.hero-buttons a[href="#cv-preview"]');
const closeCv = document.getElementById("close-cv");
const closeCvFooter = document.getElementById("close-cv-footer");

if (cvModal && cvButton) {
    cvButton.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();

        cvModal.style.display = "block";
        document.body.style.overflow = "hidden";
    });
}

function closeCVPreview() {
    if (!cvModal) return;

    cvModal.style.display = "none";
    document.body.style.overflow = "";
}

if (closeCv) {
    closeCv.addEventListener("click", closeCVPreview);
}

if (closeCvFooter) {
    closeCvFooter.addEventListener("click", closeCVPreview);
}

if (cvModal) {
    cvModal.addEventListener("click", function(event) {
        if (event.target === cvModal) {
            closeCVPreview();
        }
    });
}




 // CONTACT FORM - AJAX SUBMISSION
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = contactForm.querySelector('button[type="submit"]');

let statusTimer;

function showFormMessage(message, type, duration) {
    clearTimeout(statusTimer);

    formStatus.textContent = message;
    formStatus.className = type;
    formStatus.style.display = "inline-block";

    statusTimer = setTimeout(function() {
        formStatus.textContent = "";
        formStatus.className = "";
        formStatus.style.display = "none";
    }, duration);
}

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    clearTimeout(statusTimer);

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formStatus.textContent = "";
    formStatus.className = "";
    formStatus.style.display = "none";

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Message submission failed.");
        }

        contactForm.reset();

        showFormMessage(
            "✔ Your message has been sent successfully!",
            "success",
            5000
        );

    } catch (error) {
        showFormMessage(
            "✕ Message not sent. Please try again.",
            "error",
            10000
        );

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message ↗";
    }
});