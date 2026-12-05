import { places } from "../data/places.mjs";

const placesContainer = document.querySelector("#places");

function displayPlaces(list) {
  list.forEach((place, index) => {
    const card = document.createElement("article");
    card.className = `card card${index + 1}`;
    card.innerHTML = `
      <h2>${place.name}</h2>
      <figure>
        <img src="images/${place.image}" alt="${place.alt}" width="300" height="200" loading="lazy">
      </figure>
      <address>${place.address}</address>
      <p>${place.description}</p>
      <button type="button">Learn more</button>
    `;
    placesContainer.appendChild(card);
  });
}

displayPlaces(places);

const visitMessage = document.querySelector("#visit-message");

const msPerDay = 1000 * 60 * 60 * 24;
const now = Date.now();
const lastVisit = Number(localStorage.getItem("lastVisit"));

if (!lastVisit) {
  visitMessage.textContent = "Welcome! Let us know if you have any questions.";
} else {
  const days = Math.floor((now - lastVisit) / msPerDay);

  if (days < 1) {
    visitMessage.textContent = "Back so soon! Awesome!";
  } else {
    visitMessage.textContent = `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
  }
}

localStorage.setItem("lastVisit", now);