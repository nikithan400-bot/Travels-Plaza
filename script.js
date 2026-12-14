
// =====================================
// TRAVELS PLAZA
// TASK 4 - MULTIPLE THEME SWITCHER
// =====================================

const heroSection = document.querySelector(".hero");
const themeButton = document.getElementById("themeButton");

// Available themes
const themes = [
    {
        className: "",
        name: "Ocean Breeze"
    },
    {
        className: "theme-lavender",
        name: "Lavender Sky"
    },
    {
        className: "theme-sunset",
        name: "Sunset Escape"
    },
    {
        className: "theme-forest",
        name: "Forest Adventure"
    }
];

// Current theme position
let currentTheme = 0;

// Button click event
themeButton.addEventListener("click", function () {

    // Move to next theme
    currentTheme = (currentTheme + 1) % themes.length;

    // Remove previous theme classes
    heroSection.classList.remove(
        "theme-lavender",
        "theme-sunset",
        "theme-forest"
    );

    // Apply selected theme
    heroSection.classList.add(
        themes[currentTheme].className
    );

    // Update button text
    themeButton.textContent =
        "Theme: " + themes[currentTheme].name;

});

// =====================================
// TASK 6 - CONTACT FORM VALIDATION
// =====================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get form values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // Error elements
        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const subjectError = document.getElementById("subjectError");
        const messageError = document.getElementById("messageError");
        const formMessage = document.getElementById("formMessage");

        // Clear previous errors
        nameError.textContent = "";
        emailError.textContent = "";
        subjectError.textContent = "";
        messageError.textContent = "";
        formMessage.textContent = "";

        let isValid = true;

        // Name validation
        if (name.length < 3) {
            nameError.textContent = "Name must contain at least 3 characters.";
            isValid = false;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        // Subject validation
        if (subject.length < 3) {
            subjectError.textContent = "Subject must contain at least 3 characters.";
            isValid = false;
        }

        // Message validation
        if (message.length < 10) {
            messageError.textContent = "Message must contain at least 10 characters.";
            isValid = false;
        }

        // Final result
        if (isValid) {

            formMessage.textContent =
                "Thank you! Your form has been submitted successfully.";

            formMessage.style.color = "#087e8b";

            contactForm.reset();

        } else {

            formMessage.textContent =
                "Please correct the errors before submitting.";

            formMessage.style.color = "#c0392b";

        }

    });

}
