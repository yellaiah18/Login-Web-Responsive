const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const modeBtn = document.getElementById("modeBtn");
const greet = document.getElementById("greet");
const form = document.getElementById("contactForm");
const msg = document.getElementById("msg");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

menuBtn.addEventListener("click", () => {
  if (nav.style.display === "flex") {
    nav.style.display = "none";
  } else {
    nav.style.display = "flex";
  }
});

modeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

window.addEventListener("load", () => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }

  showGreeting();
});

function showGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    greet.textContent = "Good Morning 🌅";
  } else if (hour < 18) {
    greet.textContent = "Good Afternoon ☀️";
  } else {
    greet.textContent = "Good Evening 🌙";
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (name === "" || email === "") {
    msg.textContent = "Please fill all fields";
    msg.style.color = "red";
    return;
  }

  if (!validateEmail(email)) {
    msg.textContent = "Invalid email format";
    msg.style.color = "red";
    return;
  }

  msg.textContent = "Form submitted successfully!";
  msg.style.color = "green";

  form.reset();
});

function validateEmail(email) {
  const pattern =
    /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

  return pattern.test(email);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "d") {
    document.body.classList.toggle("dark");
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 600) {
    nav.style.display = "flex";
  } else {
    nav.style.display = "none";
  }
});
