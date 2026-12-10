import { setupMenu } from "./menu.js";
import { setFooterYear } from "./footer.js";

const experienceLabels = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  experienced: "Experienced"
};

const purposeLabels = {
  eggs: "Egg production",
  meat: "Meat production",
  dual: "Both meat and eggs"
};

setupMenu();
setFooterYear();

const params = new URLSearchParams(window.location.search);
const results = document.querySelector("#results");
const message = document.querySelector("#thanks-message");

const fields = [
  ["Name", params.get("fullname")],
  ["Email", params.get("email")],
  ["Farming experience", experienceLabels[params.get("experience")]],
  ["Farming purpose", purposeLabels[params.get("purpose")]],
  ["Question or needs", params.get("message")]
];

const isComplete = fields.every(([, value]) => value);

if (!isComplete) {
  message.textContent = "No request was found. Please use the guidance form to send one.";
} else {
  fields.forEach(([label, value]) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const detail = document.createElement("dd");

    term.textContent = label;
    detail.textContent = value;

    row.append(term, detail);
    results.append(row);
  });
}