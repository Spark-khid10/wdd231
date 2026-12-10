export function setupMenu() {
  const button = document.querySelector("#menu-button");
  const nav = document.querySelector("#site-nav");

  if (!button || !nav) return;

  button.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", isOpen);
  });
}