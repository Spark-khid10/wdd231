import { setupMenu } from "./menu.js";
import { setFooterYear } from "./footer.js";
import { getBreeds } from "./data.js";
import { getFavorites, toggleFavorite } from "./storage.js";

const list = document.querySelector("#breed-list");
const status = document.querySelector("#status");
const favoriteCount = document.querySelector("#favorite-count");
const dialog = document.querySelector("#breed-dialog");
const dialogContent = document.querySelector("#dialog-content");
const closeButton = document.querySelector("#close-dialog");
const filterButtons = document.querySelectorAll(".filters button");

const purposeLabels = { eggs: "Eggs", meat: "Meat", dual: "Dual-purpose" };

let breeds = [];
let currentFilter = "all";

function cardTemplate(breed, isFavorite) {
  return `
    <li class="breed-card">
      <img src="${breed.image}" alt="${breed.imageAlt}" width="320" height="240" loading="lazy">
      <div class="breed-body">
        <h2>${breed.name}</h2>
        <p class="tag">${purposeLabels[breed.purpose]}</p>
        <dl>
          <div><dt>Eggs per year</dt><dd>${breed.eggsPerYear}</dd></div>
          <div><dt>Growth rate</dt><dd>${breed.growthRate}</dd></div>
          <div><dt>Temperament</dt><dd>${breed.temperament}</dd></div>
          <div><dt>Climate</dt><dd>${breed.climate}</dd></div>
        </dl>
        <div class="card-actions">
          <button type="button" class="details-button" data-id="${breed.id}" aria-label="View details for ${breed.name}">View details</button>
          <button type="button" class="favorite-button" data-id="${breed.id}" aria-pressed="${isFavorite}" aria-label="Favorite ${breed.name}">Favorite</button>
        </div>
      </div>
    </li>`;
}

function updateFavoriteCount() {
  const total = getFavorites().length;
  favoriteCount.textContent = `Favorites saved on this device: ${total}`;
}

function displayBreeds() {
  const favorites = getFavorites();
  const visible = currentFilter === "all"
    ? breeds
    : breeds.filter((breed) => breed.purpose === currentFilter);

  list.innerHTML = visible
    .map((breed) => cardTemplate(breed, favorites.includes(breed.id)))
    .join("");

  const totalEggs = visible.reduce((sum, breed) => sum + breed.eggsPerYear, 0);
  const average = visible.length ? Math.round(totalEggs / visible.length) : 0;

  status.textContent = `Showing ${visible.length} of ${breeds.length} breeds. Average eggs per year: ${average}.`;
}

function openDialog(id) {
  const breed = breeds.find((item) => item.id === id);

  if (!breed) return;

  dialogContent.innerHTML = `
    <h2 id="dialog-title">${breed.name}</h2>
    <p class="tag">${purposeLabels[breed.purpose]}</p>
    <h3>Appearance</h3>
    <p>${breed.appearance}</p>
    <h3>Feeding and care</h3>
    <p>${breed.care}</p>`;

  dialog.showModal();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.setAttribute("aria-pressed", item === button));
    displayBreeds();
  });
});

list.addEventListener("click", (event) => {
  const detailsButton = event.target.closest(".details-button");
  const favoriteButton = event.target.closest(".favorite-button");

  if (detailsButton) {
    openDialog(Number(detailsButton.dataset.id));
  }

  if (favoriteButton) {
    const isSaved = toggleFavorite(Number(favoriteButton.dataset.id));
    favoriteButton.setAttribute("aria-pressed", isSaved);
    updateFavoriteCount();
  }
});

closeButton.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

async function init() {
  setupMenu();
  setFooterYear();

  breeds = await getBreeds();

  if (breeds.length === 0) {
    status.textContent = "Sorry, the breed list could not be loaded. Please try again later.";
    return;
  }

  displayBreeds();
  updateFavoriteCount();
}

init();