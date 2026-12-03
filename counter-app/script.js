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
  // Gold colour for plus, navy for zero
  if (count > 0) {
    countText.style.color = "#1a7a3a";
  } else {
    countText.style.color = "#103454";
  }
  // Minus is disabled at 0, the counter never goes below 0
  minusBtn.disabled = count === 0;
}

// Button clicks
plusBtn.addEventListener("click", function () {
  count = count + 1;
  showCount();
});

minusBtn.addEventListener("click", function () {
  if (count > 0) {
    count = count - 1;
    showCount();
  }
});

resetBtn.addEventListener("click", function () {
  count = 0;
  showCount();
});

// Keyboard support: + key adds, - key subtracts (never below 0)
document.addEventListener("keydown", function (event) {
  if (event.key === "+") {
    count = count + 1;
    showCount();
  }
  if (event.key === "-") {
    if (count > 0) {
      count = count - 1;
      showCount();
    }
  }
});

showCount();
