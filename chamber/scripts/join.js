const timestampField = document.querySelector("#timestamp");

timestampField.value = new Date().toISOString();

const openButtons = document.querySelectorAll(".info-link");
const closeButtons = document.querySelectorAll(".close-modal");
const dialogs = document.querySelectorAll("dialog");

openButtons.forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.modal).showModal();
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.closest("dialog").close();
  });
});

dialogs.forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});