document.addEventListener("DOMContentLoaded", () => {

  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");
  const showLogin = document.getElementById("showLogin");
  const showRegister = document.getElementById("showRegister");

  const termsModal = document.getElementById("termsModal");
  const openTerms = document.getElementById("openTerms");
  const closeTerms = document.getElementById("closeTerms");

  /* SWITCH FORM */
  showLogin.addEventListener("click", (e) => {
    e.preventDefault();
    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
  });

  showRegister.addEventListener("click", (e) => {
    e.preventDefault();
    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");
  });

  /* PASSWORD TOGGLE */
  document.querySelectorAll(".togglePassword").forEach(icon => {
    icon.addEventListener("click", () => {
      const input = document.getElementById(icon.dataset.target);

      if (input.type === "password") {
        input.type = "text";
        icon.textContent = "🙈";
      } else {
        input.type = "password";
        icon.textContent = "👁️";
      }
    });
  });

  /* TERMS MODAL */
  openTerms.addEventListener("click", (e) => {
    e.preventDefault();
    termsModal.classList.remove("hidden");
  });

  closeTerms.addEventListener("click", () => {
    termsModal.classList.add("hidden");
  });

  /* REGISTER LOGIC */
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = {
      name: document.getElementById("name").value,
      username: document.getElementById("username").value,
      password: document.getElementById("password").value,
      gender: document.getElementById("gender").value,
      phone: document.getElementById("phone").value
    };

    localStorage.setItem("airbnbUser", JSON.stringify(user));

    alert("✅ Registration successful!");

    registerForm.reset();
    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
  });

  /* LOGIN LOGIC */
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const stored = JSON.parse(localStorage.getItem("airbnbUser"));
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    if (stored && username === stored.username && password === stored.password) {
      alert("🎉 Welcome back!");
      window.location.href = "home.html";
    } else {
      alert("❌ Wrong username or password");
    }
  });

});
