
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("grid-form");

  const fields = {
    firstName: document.getElementById("firstName"),
    lastName: document.getElementById("lastName"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirm-password")
  };

  const patterns = {
    name: /^[A-Za-z]{2,}(?:[ '-][A-Za-z]+)*$/,
    email: /^[^ ]+@[^ ]+\.[a-z]{2,3}$/,
    phone: /^[0-9]{10}$/,
    password: {
      length: /.{8,}/,
      lowercase: /[a-z]/,
      uppercase: /[A-Z]/,
      digit: /[0-9]/,
      special: /[!@#$%^&*(),.?":{}|<>]/
    }
  };

  function showError(input, message) {
    let error = input.nextElementSibling;
    if (!error || !error.classList.contains("error-msg")) {
      error = document.createElement("small");
      error.classList.add("error-msg");
      input.after(error);
    }
    error.textContent = message;

    input.classList.add("invalid");
    input.classList.remove("valid");
  }

  function clearError(input) {
    const error = input.nextElementSibling;
    if (error && error.classList.contains("error-msg")) {
      error.textContent = "";
    }

    input.classList.remove("invalid");
    input.classList.add("valid");
  }

  function validateName(input) {
    if (!patterns.name.test(input.value)) {
      showError(input, "Only letters, apostrophes, hyphens; min 2 letters");
      return false;
    }
    clearError(input);
    return true;
  }

  function validateEmail(input) {
    if (!patterns.email.test(input.value)) {
      showError(input, "Enter a valid email");
      return false;
    }
    clearError(input);
    return true;
  }

  function validatePhone(input) {
    if (!patterns.phone.test(input.value)) {
      showError(input, "Phone must be 10 digits");
      return false;
    }
    clearError(input);
    return true;
  }

  function validatePassword(input) {
    const p = patterns.password;
    const messages = [];
    if (!p.length.test(input.value)) messages.push("≥8 chars");
    if (!p.lowercase.test(input.value)) messages.push("a lowercase");
    if (!p.uppercase.test(input.value)) messages.push("an uppercase");
    if (!p.digit.test(input.value)) messages.push("a number");
    if (!p.special.test(input.value)) messages.push("a special char");

    if (messages.length) {
      showError(input, "Password must include: " + messages.join(", "));
      return false;
    }
    clearError(input);
    return true;
  }

  function validateConfirmPassword() {
    if (fields.confirmPassword.value !== fields.password.value) {
      showError(fields.confirmPassword, "Passwords do not match");
      return false;
    }
    clearError(fields.confirmPassword);
    return true;
  }

  // Live validation
  fields.firstName.addEventListener("input", () => validateName(fields.firstName));
  fields.lastName.addEventListener("input", () => validateName(fields.lastName));
  fields.email.addEventListener("input", () => validateEmail(fields.email));
  fields.phone.addEventListener("input", () => validatePhone(fields.phone));
  fields.password.addEventListener("input", () => {
    validatePassword(fields.password);
    validateConfirmPassword();
  });
  fields.confirmPassword.addEventListener("input", validateConfirmPassword);

  
form.addEventListener("submit", async (e) => {
  e.preventDefault(); // prevent default form submission

  // Run your validation first
  const valid =
    validateName(fields.firstName) &
    validateName(fields.lastName) &
    validateEmail(fields.email) &
    validatePhone(fields.phone) &
    validatePassword(fields.password) &
    validateConfirmPassword();

  if (!valid) return; // stop if validation fails

  // Prepare data to send
  const formData = {
    firstName: fields.firstName.value,
    lastName: fields.lastName.value,
    email: fields.email.value,
    phone: fields.phone.value,
    password: fields.password.value
  };

  try {
    const response = await fetch("http://localhost:5000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const result = await response.json();
    alert(result.message); // show success or error from backend
  } catch (err) {
    console.error(err);
    alert("Failed to register. Please try again.");
  }
});

});
