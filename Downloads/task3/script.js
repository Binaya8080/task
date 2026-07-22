// ===== Step 1: Grab the elements we need =====
const nameInput = document.getElementById("nameInput");
const submitBtn = document.getElementById("submitBtn");
const greeting = document.getElementById("greeting");

// ===== Step 2: Live preview as the user types =====
// We still update in real time, but we keep it a "preview" until submitted.
nameInput.addEventListener("input", function () {
  const name = nameInput.value.trim();

  // Enable the submit button only when there's real text to submit
  submitBtn.disabled = name === "";

  // Remove the "submitted" styling once the user starts editing again
  greeting.classList.remove("submitted");

  if (name === "") {
    greeting.textContent = "Waiting for your name...";
  } else {
    greeting.textContent = `Hi ${name}? Click submit to say hello!`;
  }
});

// ===== Step 3: Handle the submit button =====
function submitName() {
  const name = nameInput.value.trim();
  if (name === "") return; // safety check, in case Enter is pressed on empty input

  greeting.textContent = `Hello, ${name}! 🎉 Great to meet you.`;
  greeting.classList.add("submitted"); // green, bold confirmation style
}

submitBtn.addEventListener("click", submitName);

// ===== Step 4: Let pressing "Enter" submit too =====
nameInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    submitName();
  }
});
