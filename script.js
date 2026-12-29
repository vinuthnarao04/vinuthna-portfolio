
const projectDetails = {
    careerconnect: {
        category: "UI/UX DESIGN · FIGMA",
        title: "CareerConnect",
        description: "CareerConnect is an AI-powered, fresher-first career platform concept. The project focuses on helping students explore opportunities, understand their career journey and manage job applications through a thoughtful user experience. It includes dashboard screens, job discovery, AI career tools, application flows and profile management. The interface was designed and prototyped in Figma.",
        tags: ["Figma", "UI/UX", "Wireframing", "Prototyping"]
    },

    fraud: {
        category: "PYTHON · DEEP LEARNING",
        title: "Credit Card Fraud Detection in Banking",
        description: "A banking-focused project exploring how suspicious transaction patterns can be identified. It uses deep learning concepts, including Graph Neural Networks and Autoencoders, to explore relationships among transaction-related entities.",
        tags: ["Python", "Deep Learning", "GNNs", "Autoencoders"]
    },

    deloitte: {
        category: "DELOITTE AUSTRALIA · FORAGE",
        title: "Data Analytics Job Simulation",
        description: "A completed professional job simulation through Forage, providing exposure to data analytics in a workplace-oriented setting.",
        tags: ["Deloitte", "Forage", "Data Analytics"]
    },

    telemetry: {
        category: "TABLEAU · MICROSOFT EXCEL",
        title: "Industrial Telemetry & Factory Performance",
        description: "An analytics project involving interactive Tableau dashboards to explore machine failure trends and operational downtime. Microsoft Excel was also used for data modelling and compensation distribution analysis across organisational tiers.",
        tags: ["Tableau", "Excel", "Data Visualization", "Dashboards"]
    }
};

const projectDialog = document.getElementById("projectDialog");
const dialogCategory = document.getElementById("dialogCategory");
const dialogTitle = document.getElementById("dialogTitle");
const dialogDescription = document.getElementById("dialogDescription");
const dialogTags = document.getElementById("dialogTags");
const closeButton = document.querySelector(".dialog-close");

document.querySelectorAll(".project-open").forEach((button) => {
    button.addEventListener("click", () => {
        const projectKey = button.dataset.open;
        const project = projectDetails[projectKey];

        if (!project || !projectDialog) return;

        dialogCategory.textContent = project.category;
        dialogTitle.textContent = project.title;
        dialogDescription.textContent = project.description;

        dialogTags.innerHTML = "";

        project.tags.forEach((tag) => {
            const tagElement = document.createElement("span");
            tagElement.textContent = tag;
            dialogTags.appendChild(tagElement);
        });

        projectDialog.showModal();
    });
});

if (closeButton && projectDialog) {
    closeButton.addEventListener("click", () => {
        projectDialog.close();
    });

    projectDialog.addEventListener("click", (event) => {
        if (event.target === projectDialog) {
            projectDialog.close();
        }
    });
}

// Reveal sections smoothly as they enter the screen.
const revealElements = document.querySelectorAll(
    ".section-heading, .about-copy, .education-card, .skill-card, .project-card, .experience-card, .certificate-card, .contact-panel"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });
}

// Highlight the navigation link for the current section.
const pageSections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {
    const navigationObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    navigationLinks.forEach((link) => {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === `#${entry.target.id}`
                        );
                    });
                }
            });
        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    pageSections.forEach((section) => {
        navigationObserver.observe(section);
    });
}
