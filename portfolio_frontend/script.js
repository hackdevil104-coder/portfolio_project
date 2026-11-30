// -------------------- Navbar Menu --------------------
const menubar = document.querySelector('#menu');
const Navbar = document.querySelector('.navbar');

menubar.onclick = () => {
    menubar.classList.toggle('bx-x');
    Navbar.classList.toggle('active');
};

// -------------------- Scroll Active Link + Animation --------------------
const sections = document.querySelectorAll('section');
const navlink = document.querySelectorAll('header nav a');

window.addEventListener('scroll', () => {

    sections.forEach(sec => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 150;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {

            // ✅ animation trigger
            sec.classList.add('start-animation');

            // active nav link
            navlink.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(
                `header nav a[href*="${id}"]`
            );
            if (activeLink) activeLink.classList.add('active');
        }
    });

    document.querySelector('.header')
        .classList.toggle('sticky', window.scrollY > 100);

    menubar.classList.remove('bx-x');
    Navbar.classList.remove('active');
});


// -------------------- Projects Fetch + Auto Retry --------------------

document.addEventListener("DOMContentLoaded", () => {
    const projectList = document.getElementById("projectList");

    if (!projectList) return;

    loadProjects();
});

async function loadProjects() {
    const projectList = document.getElementById("projectList");
    const API_URL = "https://api.muniyaraj.online/projects";

    if (!projectList) return;

    projectList.innerHTML = `
        <p class="project-loading">Loading projects... Please wait.</p>
    `;

    const maxAttempts = 5;
    const retryDelays = [3000, 5000, 8000, 13000];

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const data = await response.json();

            projectList.innerHTML = "";

            if (!Array.isArray(data) || data.length === 0) {
                projectList.innerHTML = `
                    <p class="project-loading">No projects available.</p>
                `;
                return;
            }

            data.forEach((project) => {
                const div = document.createElement("div");
                div.classList.add("project-box");

                const content = document.createElement("div");
                content.classList.add("education-content");

                const inner = document.createElement("div");
                inner.classList.add("content");

                const heading = document.createElement("h3");
                heading.textContent = project.projectName || "";

                const description = document.createElement("p");
                description.textContent = project.description || "";

                const links = document.createElement("div");
                links.classList.add("project-links");

                if (project.liveUrl) {
                    const liveLink = document.createElement("a");
                    liveLink.href = project.liveUrl;
                    liveLink.target = "_blank";
                    liveLink.rel = "noopener noreferrer";
                    liveLink.className = "btn";
                    liveLink.textContent = "Live";
                    links.appendChild(liveLink);
                }

                if (project.githubUrl) {
                    const githubLink = document.createElement("a");
                    githubLink.href = project.githubUrl;
                    githubLink.target = "_blank";
                    githubLink.rel = "noopener noreferrer";
                    githubLink.className = "btn";
                    githubLink.textContent = "GitHub";
                    links.appendChild(githubLink);
                }

                inner.appendChild(heading);
                inner.appendChild(description);
                inner.appendChild(links);

                content.appendChild(inner);
                div.appendChild(content);
                projectList.appendChild(div);
            });

            triggerProjectAnimation();
            return;

        } catch (error) {
            console.error(`Projects fetch attempt ${attempt} failed:`, error);

            if (attempt === maxAttempts) {
                projectList.innerHTML = `
                    <p class="project-loading">
                        Unable to load projects.
                        <button onclick="loadProjects()">Retry</button>
                    </p>
                `;
                return;
            }

            projectList.innerHTML = `
                <p class="project-loading">
                    Server waking up... Retrying (${attempt}/${maxAttempts - 1})
                </p>
            `;

            await new Promise(resolve =>
                setTimeout(resolve, retryDelays[attempt - 1])
            );
        }
    }
}

// -------------------- FORCE PROJECT ANIMATION --------------------

function triggerProjectAnimation() {
    const projectSection = document.getElementById("projects");

    if (!projectSection) return;

    const top = window.scrollY;
    const offset = projectSection.offsetTop - 150;
    const height = projectSection.offsetHeight;

    if (top >= offset && top < offset + height) {
        projectSection.classList.add("start-animation");
    }
}


// -------------------- Contact Form Validation --------------------

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = contactForm.fullName.value.trim();
        const email = contactForm.email.value.trim();
        const mobile = contactForm.mobile.value.trim();
        const subject = contactForm.subject.value.trim();
        const message = contactForm.message.value.trim();

        if (name === "") return alert("Name is required");

        if (!/^[0-9]{10}$/.test(mobile))
            return alert("Phone number must be 10 digits");

        if (!/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@gmail\.com$/.test(email))
            return alert("Enter valid Gmail");

        if (!/^[A-Za-z\s]+$/.test(subject))
            return alert("Subject must contain letters only");

        if (message === "") return alert("Message cannot be empty");

        
fetch("https://api.muniyaraj.online/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, mobile, subject, message })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to send message");
            }

            alert("Message sent successfully ✅");
            contactForm.reset();
        })
        .catch(error => {
            console.error("Contact Error:", error);
            alert("Error sending message ❌");
        });
    });
}
