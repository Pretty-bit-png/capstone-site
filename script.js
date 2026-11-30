const projects = [
    {
        title: "Bio Page",
        description: "My first HTML and CSS webpage.",
        category: "HTML and CSS"
    },
    {
        title: "Responsive Navigation",
        description: "A navigation bar that adapts to different screen sizes.",
        category: "CSS"
    },
    {
        title: "Grid Gallery",
        description: "A collection of cards arranged using CSS Grid.",
        category: "CSS Grid"
    },
    {
        title: "Contact Form",
        description: "A form that collects information using HTML and JavaScript.",
        category: "HTML and JavaScript"
    }
];

const projectsGrid = document.querySelector("#projectsGrid");

if (projectsGrid) {
    projects.forEach(function(project) {
        const card = document.createElement("div");

        card.classList.add("project-card");

        card.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <p><strong>Category:</strong> ${project.category}</p>
        `;

        projectsGrid.appendChild(card);
    });
}

const form = document.querySelector("#contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const formMessage = document.querySelector("#formMessage");

        formMessage.textContent = "Thank you! Your message has been received.";

        form.reset();
    });
}

const themeToggle = document.querySelector("#themeToggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

if (themeToggle) {
    themeToggle.textContent = document.body.classList.contains("dark-mode")
        ? "Switch to Light Mode"
        : "Switch to Dark Mode";

    themeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");

        const isDarkMode = document.body.classList.contains("dark-mode");

        localStorage.setItem("theme", isDarkMode ? "dark" : "light");

        themeToggle.textContent = isDarkMode
            ? "Switch to Light Mode"
            : "Switch to Dark Mode";
    });
}
