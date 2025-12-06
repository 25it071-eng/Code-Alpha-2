// Smooth scroll for navigation links
document.querySelectorAll("nav ul li a").forEach(link => {
    link.addEventListener("click", () => {
        const section = document.querySelector(link.getAttribute("href"));
        section.scrollIntoView({ behavior: "smooth" });
    });
});
