const openMenu = document.querySelector(".open-menu");
const closeMenu = document.querySelector(".close-menu");
const nav = document.querySelector("nav");
const overlay = document.querySelector(".overlay");
const dropdownLinks = document.querySelectorAll(".nav-link");

/* ---------- Mobile menu ---------- */
function setMenu(open) {
  nav.classList.toggle("active", open);
  overlay.classList.toggle("active", open);
  document.body.classList.toggle("no-scroll", open);
}

openMenu.addEventListener("click", () => setMenu(true));
closeMenu.addEventListener("click", () => setMenu(false));
overlay.addEventListener("click", () => setMenu(false));

// The menu icons are <img role="button">, so support Enter / Space too
[openMenu, closeMenu].forEach((icon) => {
  icon.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      icon.click();
    }
  });
});

/* ---------- Dropdowns ---------- */
function setDropdown(link, open) {
  link.classList.toggle("link-open", open);
  link.querySelector(".dropdown-btn").setAttribute("aria-expanded", open);
}

dropdownLinks.forEach((link) => {
  if (!link.querySelector(".dropdown-list")) return;

  link.addEventListener("click", (e) => {
    // Clicking an item inside the open list shouldn't toggle it
    if (e.target.closest(".dropdown-list")) return;
    setDropdown(link, !link.classList.contains("link-open"));
  });
});

// Clicking anywhere outside an open dropdown closes it
document.addEventListener("click", (e) => {
  dropdownLinks.forEach((link) => {
    if (link.classList.contains("link-open") && !link.contains(e.target)) {
      setDropdown(link, false);
    }
  });
});

/* ---------- Escape closes everything ---------- */
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  setMenu(false);
  dropdownLinks.forEach((link) => {
    if (link.querySelector(".dropdown-list")) setDropdown(link, false);
  });
});
