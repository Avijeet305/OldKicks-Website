// Form validation and handling
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.querySelector(".login-form");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");

  // Create toast container if it doesn't exist
  let toastContainer = document.querySelector(".toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.className = "toast-container";
    document.body.appendChild(toastContainer);
  }

  // Form submission handling
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Basic validation
    if (!usernameInput.value.trim()) {
      showError(usernameInput, "Username is required");
      return;
    }

    if (!passwordInput.value.trim()) {
      showError(passwordInput, "Password is required");
      return;
    }

    // If validation passes, show success toast and redirect
    showToast("Thank you for signing in!", "success");

    // Clear form
    loginForm.reset();

    // Redirect to home page after a short delay
    setTimeout(() => {
      window.location.href = "/html/home.html";
    }, 1500);
  });

  // Input validation on blur
  usernameInput.addEventListener("blur", function () {
    if (!this.value.trim()) {
      showError(this, "Username is required");
    } else {
      clearError(this);
    }
  });

  passwordInput.addEventListener("blur", function () {
    if (!this.value.trim()) {
      showError(this, "Password is required");
    } else {
      clearError(this);
    }
  });

  // Social login buttons
  const socialButtons = document.querySelectorAll(".social-btn");
  socialButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      const provider = this.classList.contains("google")
        ? "Google"
        : "Facebook";
      showToast(`Signing in with ${provider}...`, "info");
      // Here you would typically implement the OAuth flow
    });
  });
});

// Toast notification function
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;

  // Add icon based on type
  const icon = document.createElement("i");
  icon.className =
    type === "success" ? "ri-checkbox-circle-fill" : "ri-information-line";
  toast.prepend(icon);

  document.querySelector(".toast-container").appendChild(toast);

  // Trigger animation
  setTimeout(() => toast.classList.add("show"), 10);

  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Helper functions for form validation
function showError(input, message) {
  const formGroup = input.closest(".form-group");
  const errorDiv =
    formGroup.querySelector(".error-message") || document.createElement("div");

  errorDiv.className = "error-message";
  errorDiv.textContent = message;
  errorDiv.style.color = "#ff4444";
  errorDiv.style.fontSize = "12px";
  errorDiv.style.marginTop = "5px";

  if (!formGroup.querySelector(".error-message")) {
    formGroup.appendChild(errorDiv);
  }

  input.style.borderColor = "#ff4444";
}

function clearError(input) {
  const formGroup = input.closest(".form-group");
  const errorDiv = formGroup.querySelector(".error-message");

  if (errorDiv) {
    errorDiv.remove();
  }

  input.style.borderColor = "#ddd";
}
