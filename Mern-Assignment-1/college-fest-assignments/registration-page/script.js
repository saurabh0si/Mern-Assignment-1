const form = document.getElementById("registration-form");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const event = document.getElementById("event").value;
  const year = form.querySelector('input[name="year"]:checked');

  message.textContent = "";
  message.className = "message";

  const missing = [];
  if (!name) missing.push("Full Name");
  if (!email) missing.push("Email");
  if (!mobile) missing.push("Mobile Number");
  if (!event) missing.push("Event");
  if (!year) missing.push("Year");

  if (missing.length) {
    show("Please fill in: " + missing.join(", ") + ".", "error");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    show("Please enter a valid email address.", "error");
    return;
  }

  if (!/^\d{10}$/.test(mobile.replace(/[\s-]/g, ""))) {
    show("Mobile number must be 10 digits.", "error");
    return;
  }

  show("Registration successful for " + name + "!", "success");
  form.reset();
});

function show(text, type) {
  message.textContent = text;
  message.className = "message " + type;
}
