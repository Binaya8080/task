const countBox = document.getElementById("countBox");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");

let count = 0;

const MIN_COUNT = 0;
const MAX_COUNT = 10;

function updateUI() {
  countBox.textContent = count;
  if (count === MIN_COUNT || count === MAX_COUNT) {
    countBox.style.color = "red";
  } else {
    countBox.style.color = "#222";
  }
  decreaseBtn.disabled = count === MIN_COUNT;
  increaseBtn.disabled = count === MAX_COUNT;
}

increaseBtn.addEventListener("click", function () {
  if (count < MAX_COUNT) {
    count++;
    updateUI();
  }
});

decreaseBtn.addEventListener("click", function () {
  if (count > MIN_COUNT) {
    count--;
    updateUI();
  }
});

updateUI();
