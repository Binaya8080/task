// ===== Step 1: Grab the elements we need =====
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");
const strengthMsg = document.getElementById("strengthMsg");
const loginBtn = document.getElementById("loginBtn");
const resultMsg = document.getElementById("resultMsg");
const loginForm = document.getElementById("loginForm");

const MIN_LENGTH = 6;

// ===== Step 2: The rule that decides password strength =====
// Returns an object describing the current state, so we only have
// one place that defines "what counts as strong."
function checkPassword(pw) {
  const isLongEnough = pw.length >= MIN_LENGTH;
  const hasNumber = /\d/.test(pw); // true if pw contains at least one digit 0-9
  const hasCapital = /[A-Z]/.test(pw); // true if pw contains at least one A-Z

  if (pw.length === 0) {
    return { valid: false, className: "", message: "" };
  }
  if (!isLongEnough) {
    return {
      valid: false,
      className: "tooshort",
      message: `Too short — needs at least ${MIN_LENGTH} characters`,
    };
  }
  if (hasNumber && hasCapital) {
    return { valid: true, className: "strong", message: "Strong password ✅" };
  }
  return {
    valid: true, // still meets the minimum length, so login is allowed
    className: "weak",
    message: "Weak password — add a number and a capital letter",
  };
}

// ===== Step 3: Update the UI every time the user types =====
passwordInput.addEventListener("input", function () {
  const result = checkPassword(passwordInput.value);

  strengthMsg.textContent = result.message;
  // Reset then apply the one class that matches the current state
  strengthMsg.className = result.className;

  // Only allow login once the minimum length is met
  loginBtn.disabled = !result.valid;

  // Clear any old result message once the user edits the password again
  resultMsg.textContent = "";
});

// ===== Step 4: Show/Hide password toggle =====
toggleBtn.addEventListener("click", function () {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  toggleBtn.textContent = isHidden ? "Hide" : "Show";
});

// ===== Step 5: Handle form submission =====
loginForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading (no real server here)

  const username = usernameInput.value.trim();
  const result = checkPassword(passwordInput.value);

  if (username === "") {
    resultMsg.textContent = "Please enter a username.";
    resultMsg.style.color = "#d9534f";
    return;
  }

  if (!result.valid) {
    resultMsg.textContent = `Password must be at least ${MIN_LENGTH} characters.`;
    resultMsg.style.color = "#d9534f";
    return;
  }

  resultMsg.textContent = `Welcome, ${username}! (${result.message})`;
  resultMsg.style.color = "#2a8f4e";
});
