const params = new URLSearchParams(window.location.search);

const fields = ["fname", "lname", "email", "phone", "organization"];

fields.forEach((name) => {
  document.querySelector(`#out-${name}`).textContent = params.get(name) || "Not provided";
});

const stamp = params.get("timestamp");
document.querySelector("#out-timestamp").textContent = stamp
  ? new Date(stamp).toLocaleString()
  : "Not available";