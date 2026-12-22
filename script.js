

const form = document.getElementById("enquiry-form");
const statusMessage = document.getElementById("form-status");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value;

    if (name === "" || course === "") {
        statusMessage.textContent =
            "Please complete the required fields.";

        statusMessage.style.color = "red";
        return;
    }

    statusMessage.textContent =
        `Thank you, ${name}! Your ${course} enquiry has been recorded in this demo.`;

    statusMessage.style.color = "green";

    form.reset();

});

// Mobile navigation menu

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const isExpanded = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isExpanded);

    menuToggle.textContent = isExpanded ? "✕" : "☰";
});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});
