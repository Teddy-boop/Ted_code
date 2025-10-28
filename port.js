//Toggle navbar
const hamburger = document.getElementById("hamburger");
const navlinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
    navlinks.classList.toggle("active")
});
//smooth scroll for links
document.querySelectorAll("nav-links a").forEach(link => {
    link.addEventListener("click", () => { 
        navlinks.classList.remove("active");

    });
});
//contact form validation
const form = document.getElementById("contact-form");
form.addEventListener("submit",(e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    
    if (!name || !email || !message) {
        alert("please fill in all fields before submitting!");
        return;
    }
    alert('Thank you,$(name)! Your message has been sent.');
    form.reset();
});