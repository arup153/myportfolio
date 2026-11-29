console.log("Portfolio Loaded Successfully");

// Typing effect
const words = ["Frontend Developer", "CSE Student", "Backend Learner", "Problem Solver"];
const typed = document.getElementById("typed");
let w = 0, c = 0, deleting = false;

function type() {
    const word = words[w];
    typed.textContent = word.substring(0, c);

    if (!deleting && c < word.length) {
        c++;
        setTimeout(type, 90);
    } else if (!deleting) {
        deleting = true;
        setTimeout(type, 1400);
    } else if (c > 0) {
        c--;
        setTimeout(type, 45);
    } else {
        deleting = false;
        w = (w + 1) % words.length;
        setTimeout(type, 300);
    }
}
type();

// Header style, scroll progress bar and active nav link
const header = document.getElementById("header");
const progress = document.getElementById("progress");
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll("#navLinks a");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (scrollTop / height) * 100 + "%";
    header.classList.toggle("scrolled", scrollTop > 40);

    let current = "home";
    sections.forEach(s => {
        if (scrollTop >= s.offsetTop - 140) current = s.id;
    });
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});

// Reveal sections on scroll
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add("show");
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
links.forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

// Contact form
const form = document.getElementById("contactForm");
const methodSel = document.getElementById("method");
const contactInput = document.getElementById("contact");
const contactLabel = document.getElementById("contactLabel");
const statusEl = document.getElementById("formStatus");
const sendBtn = document.getElementById("sendBtn");

function updateMethod() {
    if (methodSel.value === "email") {
        contactInput.type = "email";
        contactInput.name = "email";
        contactInput.placeholder = "you@example.com";
        contactInput.removeAttribute("pattern");
        contactInput.removeAttribute("title");
        contactLabel.textContent = "Email";
    } else {
        contactInput.type = "tel";
        contactInput.name = "mobile";
        contactInput.placeholder = "Your mobile number";
        contactInput.setAttribute("pattern", "[0-9+ ]{10,15}");
        contactInput.setAttribute("title", "Enter 10 to 15 digits");
        contactLabel.textContent = "Mobile number";
    }
    contactInput.value = "";
}
methodSel.addEventListener("change", updateMethod);

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusEl.className = "form-status";
    statusEl.textContent = "Sending...";
    sendBtn.disabled = true;

    try {
        const res = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" }
        });

        if (res.ok) {
            statusEl.textContent = "Message sent. Thank you!";
            statusEl.classList.add("ok");
            form.reset();
            updateMethod();
            sendBtn.disabled = false;
        } else {
            // Formspree answered with an error (for example reCAPTCHA or confirmation needed).
            // Send the normal way, so Formspree can show its own check page.
            statusEl.textContent = "Almost done, finishing on Formspree...";
            form.submit();
        }
    } catch (err) {
        console.error("Form error:", err);
        statusEl.textContent = "Could not reach the server. Open the site with Live Server or your live link, and turn off ad blockers for this page.";
        statusEl.classList.add("err");
        sendBtn.disabled = false;
    }
});