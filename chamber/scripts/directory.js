const url = "data/members.json";
const membersContainer = document.querySelector("#members");

const levels = { 1: "Member", 2: "Silver", 3: "Gold" };

async function getMembers() {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const data = await response.json();
    displayMembers(data.members);
  } catch (error) {
    console.error(error);
    membersContainer.textContent = "Sorry, the member directory could not be loaded.";
  }
}

function displayMembers(members) {
  members.forEach((member) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-head">
        <h2>${member.name}</h2>
        <p class="tagline">${member.tagline}</p>
      </div>
      <div class="card-body">
        <img src="images/${member.image}" alt="${member.name} logo" width="120" height="120" loading="lazy">
        <div class="details">
          <p><strong>EMAIL:</strong> ${member.email}</p>
          <p><strong>PHONE:</strong> ${member.phone}</p>
          <p><strong>URL:</strong> <a href="${member.website}">${member.website.replace("https://", "")}</a></p>
          <p class="level level-${member.membership}">${levels[member.membership]} member</p>
        </div>
      </div>
    `;
    membersContainer.appendChild(card);
  });
}

getMembers();

const gridButton = document.querySelector("#grid");
const listButton = document.querySelector("#list");

gridButton.addEventListener("click", () => {
  membersContainer.classList.add("grid");
  membersContainer.classList.remove("list");
  gridButton.setAttribute("aria-pressed", "true");
  listButton.setAttribute("aria-pressed", "false");
});

listButton.addEventListener("click", () => {
  membersContainer.classList.add("list");
  membersContainer.classList.remove("grid");
  listButton.setAttribute("aria-pressed", "true");
  gridButton.setAttribute("aria-pressed", "false");
});