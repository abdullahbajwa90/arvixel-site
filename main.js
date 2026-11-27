// ---- Site config: update after the GitHub Release exists ----
const RELEASES_URL = "https://github.com/abdullahbajwa90/arvixel-agent-releases/releases";
const SETUP_URL = "https://github.com/abdullahbajwa90/arvixel-agent-releases/releases/download/v0.1.0/Arvixel.Agent_0.1.0_x64-setup.exe";
const MSI_URL = "https://github.com/abdullahbajwa90/arvixel-agent-releases/releases/download/v0.1.0/Arvixel.Agent_0.1.0_x64_en-US.msi";

document.querySelectorAll("[data-dl=setup]").forEach(a => a.href = SETUP_URL);
document.querySelectorAll("[data-dl=msi]").forEach(a => a.href = MSI_URL);

// header blur on scroll
const nav = document.querySelector("header.nav");
const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 12);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// mobile menu
const mb = document.querySelector(".menu-btn");
const links = document.querySelector(".links");
if (mb && links) {
  mb.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
}

// scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: .12 });
document.querySelectorAll(".rv").forEach(el => io.observe(el));

// hide screenshots that are not present yet
document.querySelectorAll("img[data-optional]").forEach(img => {
  img.addEventListener("error", () => { const box = img.closest(".shot,.split-img"); (box || img).style.display = "none"; });
});

document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
