// Calculator
// Simple idea: keep the first number, the operator, and the number being typed.
// Press = to get the answer.

// The screen
const display = document.getElementById("display");

// firstNumber: number typed before the operator
// operator: + - * / or %
// typingNew: true when the next digit starts a fresh number
let firstNumber = null;
let operator = null;
let typingNew = true;

function show(value) {
  display.textContent = value;
}

// Do the maths for two numbers and one operator
function calculate(a, b, op) {
  if (op === "+") {
    return a + b;
  }
  if (op === "-") {
    return a - b;
  }
  if (op === "*") {
    return a * b;
  }
  if (op === "/") {
    if (b === 0) {
      return "Error";
    }
    return a / b;
  }
  if (op === "%") {
    return a % b;
  }
  return b;
}

// Keep the answer short and clean (max 10 decimal places)
function cleanNumber(num) {
  if (typeof num === "string") {
    return num;
  }
  return String(parseFloat(num.toFixed(10)));
}

// A digit button was pressed
function pressDigit(digit) {
  if (typingNew) {
    show(digit);
    typingNew = false;
  } else {
    // Do not let the number grow too long
    if (display.textContent.replace("-", "").length < 12) {
      show(display.textContent === "0" ? digit : display.textContent + digit);
    }
  }
}

// A dot was pressed, only one dot per number
function pressDot() {
  if (typingNew) {
    show("0.");
    typingNew = false;
  } else if (!display.textContent.includes(".")) {
    show(display.textContent + ".");
  }
}

// An operator button was pressed
function pressOperator(op) {
  const current = parseFloat(display.textContent);
  if (firstNumber !== null && operator !== null && !typingNew) {
    // Chain sums: 2 + 3 + 4 works without pressing =
    firstNumber = calculate(firstNumber, current, operator);
    show(cleanNumber(firstNumber));
  } else {
    firstNumber = current;
  }
  operator = op;
  typingNew = true;
}

// The = button was pressed
function pressEquals() {
  if (firstNumber === null || operator === null) {
    return;
  }
  const current = parseFloat(display.textContent);
  const result = calculate(firstNumber, current, operator);
  show(cleanNumber(result));
  firstNumber = null;
  operator = null;
  typingNew = true;
}

// C clears everything
function pressClear() {
  firstNumber = null;
  operator = null;
  typingNew = true;
  show("0");
}

// DEL removes the last digit
function pressBack() {
  if (typingNew) {
    return;
  }
  const text = display.textContent;
  if (text.length <= 1) {
    show("0");
    typingNew = true;
  } else {
    show(text.slice(0, -1));
  }
}

// One click handler for all buttons
document.querySelectorAll(".key").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const action = btn.getAttribute("data-action");
    const value = btn.getAttribute("data-value");
    if (action === "digit") {
      pressDigit(value);
    } else if (action === "dot") {
      pressDot();
    } else if (action === "operator") {
      pressOperator(value);
    } else if (action === "equals") {
      pressEquals();
    } else if (action === "clear") {
      pressClear();
    } else if (action === "back") {
      pressBack();
    }
  });
});

// Keyboard support: digits, operators, Enter for =, Escape for C
document.addEventListener("keydown", function (event) {
  if (event.key >= "0" && event.key <= "9") {
    pressDigit(event.key);
  } else if (event.key === ".") {
    pressDot();
  } else if (["+", "-", "*", "/", "%"].includes(event.key)) {
    pressOperator(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    pressEquals();
  } else if (event.key === "Escape") {
    pressClear();
  } else if (event.key === "Backspace") {
    pressBack();
  }
});
