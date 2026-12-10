export function setFooterYear() {
  const year = document.querySelector("#currentyear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
}