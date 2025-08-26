/*document.addEventListener("DOMContentLoaded", () => {
  // --- LOGIN FORM ---
  const form = document.getElementById("login-form");
  const emailField = document.getElementById("login-email");
  const passwordField = document.getElementById("login-password");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      if (!emailField.value || !passwordField.value) {
        alert("Please enter email and password.");
        return;
      }

      const loginData = {
        email: emailField.value,
        password: passwordField.value
      };

      try {
        const response = await fetch("http://localhost:5000/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(loginData)
        });

        const result = await response.json();

        if (response.ok) {
          localStorage.setItem("token", result.token);
          window.location.href = "dashboard.html";
        } else {
          alert(result.message);
        }
      } catch (err) {
        console.error(err);
        alert("Server error. Please try again later.");
      }
    });
  }

  // --- LOGOUT BUTTON ---
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("token");
      window.location.href = "login.html";
    });
  }
});*/

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  const emailField = document.getElementById("login-email");
  const passwordField = document.getElementById("login-password");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      if (!emailField.value || !passwordField.value) {
        alert("Please enter email and password.");
        return;
      }
      
      const loginData = {
        email: emailField.value,
        password: passwordField.value
      };

      try {
        const response = await fetch("http://localhost:5000/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(loginData)
        });

        const result = await response.json();

        if (response.ok) {
          // Store JWT token
          localStorage.setItem("token", result.token);
          /*localStorage.setItem("userEmail", result.email); // ✅ Save email for later use*/
           // Store user's first and last name
          localStorage.setItem("firstName", result.user.firstName);
          localStorage.setItem("lastName", result.user.lastName);
          
          // Redirect to dashboard
          window.location.href = "dashboard.html";
        } else {
          alert(result.message);
        }
      } catch (err) {
        console.error(err);
        alert("Server error. Please try again later.");
      }
    });
  }
});

