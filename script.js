const menuButton = document.querySelector(".menu-icon");
const mobileNav = document.querySelector("#mobile-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";

  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigatiemenu" : "Sluit navigatiemenu");

  mobileNav.hidden = isOpen;
});

// Stap 1: Elementen selecteren
let filterButton = document.querySelector(".filter-button");
let filterWindow = document.querySelector(".filter-window");

// Stap 2: Luisteren naar een klik
filterButton.addEventListener("click", function() {

  // Stap 3: Filtervenster openen of sluiten
  filterWindow.classList.toggle("open");

});

// Sluitknop selecteren
let closeFilter = document.querySelector(".close-filter");

// Filtervenster sluiten bij een klik
closeFilter.addEventListener("click", function() {
  filterWindow.classList.remove("open");
});