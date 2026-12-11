const API = "http://localhost:3000/api/auth";

const tabLogin = document.getElementById("tabLogin");
const tabSignup = document.getElementById("tabSignup");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");

let mode = "login";

function setMode(newMode) {
  mode = newMode;
  message.textContent = "";
  if (mode === "login") {
    tabLogin.classList.add("active");
    tabSignup.classList.remove("active");
    nameInput.style.display = "none";
    submitBtn.textContent = "Login";
  } else {
    tabSignup.classList.add("active");
    tabLogin.classList.remove("active");
    nameInput.style.display = "block";
    submitBtn.textContent = "Create Account";
  }
}

tabLogin.addEventListener("click", () => setMode("login"));
tabSignup.addEventListener("click", () => setMode("signup"));

submitBtn.addEventListener("click", async () => {
  message.style.color = "red";
  message.textContent = "";

  const body = {
    email: emailInput.value,
    password: passwordInput.value,
  };
  if (mode === "signup") body.name = nameInput.value;

  try {
    const res = await fetch(`${API}/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();

    if (!res.ok) {
      message.textContent = data.error || "Something went wrong";
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    message.style.color = "green";
    message.textContent = "Success! Redirecting...";
    setTimeout(() => {
      window.location.href = "./index.html";
    }, 800);
  } catch (err) {
    message.textContent = "Cannot reach the server. Is the backend running?";
  }
});