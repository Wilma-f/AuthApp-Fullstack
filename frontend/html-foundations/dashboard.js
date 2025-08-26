document.addEventListener("DOMContentLoaded", () => {
 
  // Logout button
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("token"); // remove token
      localStorage.removeItem("firstName");
      localStorage.removeItem("lastName");
      window.location.href = "login.html"; // go back to login
    });
  }

  // Show welcome message
  const welcome = document.getElementById("welcome-msg");
  const firstName = localStorage.getItem("firstName");
  const lastName = localStorage.getItem("lastName");

  if (welcome && firstName && lastName) {
    welcome.textContent = `Welcome, ${firstName} ${lastName}!`;
  }
});
