welcomeMessage();

function welcomeMessage() {
  let userName = prompt("Tolong masukan nama Anda:");

  if (userName === "" || userName === null) {
    userName = "Guest";
  }

  document.getElementById("welcome-speech").innerText = "Hi, " + userName + "!";
}

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Harap semua field form diisi terlebih dahulu!");
    return;
  }

  document.getElementById("previewName").textContent = name;
  document.getElementById("previewEmail").textContent = email;
  document.getElementById("previewMessage").textContent = message;
});

const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});
