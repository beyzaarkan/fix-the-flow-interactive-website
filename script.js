const menuButton = document.querySelector(".menu-icon");
const mobileNav = document.querySelector("#mobile-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";

  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Open navigatiemenu" : "Sluit navigatiemenu",
  );

  mobileNav.hidden = isOpen;
});

// Stap 1: Elementen selecteren
let filterButton = document.querySelector(".filter-button");
let filterWindow = document.querySelector(".filter-window");

// Stap 2: Luisteren naar een klik
filterButton.addEventListener("click", function () {
  // Stap 3: Filtervenster openen of sluiten
  filterWindow.classList.toggle("open");
});

// Sluitknop selecteren
let closeFilter = document.querySelector(".close-filter");

// Filtervenster sluiten bij een klik
closeFilter.addEventListener("click", function () {
  filterWindow.classList.remove("open");
});

// Elementen selecteren voor het filteren
let applyButton = document.querySelector(".apply-filter");
let articles = document.querySelectorAll(".article-card");
let checkboxes = document.querySelectorAll(".filter-window input");
let articleCount = document.querySelector("#article-count");
let activeFilters = document.querySelector(".active-filters");

console.log(articles);
console.log(checkboxes);

// Luisteren naar een klik op Toepassen
applyButton.addEventListener("click", function () {
  let selectedCategories = [];

  // Aangevinkte categorieën verzamelen
  checkboxes.forEach(function (checkbox) {
    if (checkbox.checked) {
      selectedCategories.push(checkbox.value);
    }
  });

  console.log(selectedCategories);

  if (selectedCategories.length > 0) {
  filterButton.textContent = "Filters (" + selectedCategories.length + ")";
} else {
  filterButton.textContent = "Filters";
}

  // Oude filterlabels verwijderen
activeFilters.innerHTML = "";

// Geselecteerde filterlabels aanmaken
selectedCategories.forEach(function (category) {
  let button = document.createElement("button");
  button.textContent = category + " ×";
  button.setAttribute("aria-label", "Verwijder filter " + category);
  filterButton.focus();

  // Filter verwijderen bij een klik
  button.addEventListener("click", function () {
    checkboxes.forEach(function (checkbox) {
      if (checkbox.value === category) {
        checkbox.checked = false;
      }
    });

    applyButton.click();
  });

  activeFilters.appendChild(button);
});

  // Artikelen tonen of verbergen
  let count = 0;

  articles.forEach(function (article) {
    if (
      selectedCategories.length === 0 ||
      selectedCategories.includes(article.dataset.category)
    ) {
      article.hidden = false;
      count++;
    } else {
      article.hidden = true;
    }
  });

  articleCount.textContent = count + " artikelen gevonden";

  // Filtervenster sluiten
  filterWindow.classList.remove("open");
});
