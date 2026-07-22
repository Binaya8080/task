// Select the button and counter display
const button = document.getElementById("counterBtn");
const counter = document.getElementById("count");

// Initial count
let count = 0;

// Increase the count each time the button is clicked
button.addEventListener("click", () => {
  count++;
  counter.textContent = count;
});
