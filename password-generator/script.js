// Password Generator
// Build a random password from the character types the user picks.

// Character groups
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

// Get the elements from the page
const passwordOut = document.getElementById("passwordOut");
const copyBtn = document.getElementById("copyBtn");
const copyMsg = document.getElementById("copyMsg");
const lengthRange = document.getElementById("lengthRange");
const lengthText = document.getElementById("lengthText");
const upperBox = document.getElementById("upperBox");
const lowerBox = document.getElementById("lowerBox");
const numberBox = document.getElementById("numberBox");
const symbolBox = document.getElementById("symbolBox");
const warnMsg = document.getElementById("warnMsg");
const generateBtn = document.getElementById("generateBtn");

// Show the chosen length next to the slider
lengthRange.addEventListener("input", function () {
  lengthText.textContent = lengthRange.value;
});

// Make a random password
function generatePassword() {
  let chars = "";
  if (upperBox.checked) {
    chars += UPPER;
  }
  if (lowerBox.checked) {
    chars += LOWER;
  }
  if (numberBox.checked) {
    chars += NUMBERS;
  }
  if (symbolBox.checked) {
    chars += SYMBOLS;
  }

  // No type picked: show a warning and stop
  if (chars === "") {
    warnMsg.hidden = false;
    return;
  }
  warnMsg.hidden = true;

  const length = parseInt(lengthRange.value, 10);
  let password = "";
  for (let i = 0; i < length; i++) {
    // Pick one random character from the pool
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }
  passwordOut.value = password;
  copyMsg.textContent = "";
}

generateBtn.addEventListener("click", generatePassword);

// Copy button: copy the password to the clipboard
copyBtn.addEventListener("click", function () {
  const password = passwordOut.value;
  if (!password || password === "Click Generate") {
    copyMsg.textContent = "Generate a password first.";
    return;
  }
  // navigator.clipboard works on secure pages; fall back to select + copy
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(password).then(function () {
      copyMsg.textContent = "Copied!";
    });
  } else {
    passwordOut.select();
    document.execCommand("copy");
    copyMsg.textContent = "Copied!";
  }
});

// Make one password when the page opens, so it is not empty
generatePassword();
