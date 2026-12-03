// Counter App
// Simple logic: keep one number, show it on the screen, change it with buttons.

// Get the elements from the page
const countText = document.getElementById("count");
const plusBtn = document.getElementById("plusBtn");
const minusBtn = document.getElementById("minusBtn");
const resetBtn = document.getElementById("resetBtn");

// The number we count. It starts at 0.
let count = 0;

// Show the current number on the screen
function showCount() {
  countText.textContent = count;
  // Gold colour for plus, red for minus, navy for zero
  if (count > 0) {
    countText.style.color = "#1a7a3a";
  } else if (count < 0) {
    countText.style.color = "#c0392b";
  } else {
    countText.style.color = "#103454";
  }
}

// Button clicks
plusBtn.addEventListener("click", function () {
  count = count + 1;
  showCount();
});

minusBtn.addEventListener("click", function () {
  count = count - 1;
  showCount();
});

resetBtn.addEventListener("click", function () {
  count = 0;
  showCount();
});

// Keyboard support: + key adds, - key subtracts
document.addEventListener("keydown", function (event) {
  if (event.key === "+") {
    count = count + 1;
    showCount();
  }
  if (event.key === "-") {
    count = count - 1;
    showCount();
  }
});

showCount();
