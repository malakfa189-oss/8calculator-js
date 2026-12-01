const display = document.getElementById("display");
const keys = document.querySelector(".keys");

let currentValue = "0";
let firstOperand = null;
let currentOperator = null;
let resetNext = false;

function renderDisplay() {
  display.textContent = currentValue;
}

function clearCalculator() {
  currentValue = "0";
  firstOperand = null;
  currentOperator = null;
  resetNext = false;
  renderDisplay();
}

function inputDigit(digit) {
  if (currentValue === "Error" || resetNext) {
    currentValue = digit;
    resetNext = false;
  } else if (currentValue === "0") {
    currentValue = digit;
  } else {
    currentValue += digit;
  }
  renderDisplay();
}

function inputDecimal() {
  if (currentValue === "Error" || resetNext) {
    currentValue = "0.";
    resetNext = false;
    renderDisplay();
    return;
  }
  if (!currentValue.includes(".")) {
    currentValue += ".";
    renderDisplay();
  }
}

function backspace() {
  if (currentValue === "Error" || resetNext) {
    clearCalculator();
    return;
  }
  if (currentValue.length <= 1) {
    currentValue = "0";
  } else {
    currentValue = currentValue.slice(0, -1);
  }
  renderDisplay();
}

function calculate(a, b, op) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? "Error" : a / b;
    case "%":
      return b === 0 ? "Error" : a % b;
    default:
      return b;
  }
}

function formatNumber(value) {
  if (value === "Error" || !Number.isFinite(value)) {
    return "Error";
  }
  const fixed = Math.round((value + Number.EPSILON) * 1e10) / 1e10;
  return String(fixed);
}

function handleOperator(nextOp) {
  if (currentValue === "Error") {
    clearCalculator();
    return;
  }

  const inputNum = parseFloat(currentValue);

  if (currentOperator !== null && !resetNext && firstOperand !== null) {
    const result = calculate(firstOperand, inputNum, currentOperator);
    const formatted = formatNumber(result);
    currentValue = formatted;
    firstOperand = formatted === "Error" ? null : parseFloat(formatted);
    renderDisplay();
  } else {
    firstOperand = inputNum;
  }

  currentOperator = nextOp;
  resetNext = true;
}

function handleEquals() {
  if (currentOperator === null || firstOperand === null || currentValue === "Error") {
    return;
  }

  const secondNum = parseFloat(currentValue);
  const result = calculate(firstOperand, secondNum, currentOperator);
  currentValue = formatNumber(result);
  firstOperand = null;
  currentOperator = null;
  resetNext = true;
  renderDisplay();
}

keys.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;

  if (btn.dataset.digit !== undefined) {
    inputDigit(btn.dataset.digit);
  } else if (btn.dataset.operator !== undefined) {
    handleOperator(btn.dataset.operator);
  } else if (btn.dataset.action === "clear") {
    clearCalculator();
  } else if (btn.dataset.action === "backspace") {
    backspace();
  } else if (btn.dataset.action === "decimal") {
    inputDecimal();
  } else if (btn.dataset.action === "calculate") {
    handleEquals();
  }
});

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (key >= "0" && key <= "9") {
    inputDigit(key);
  } else if (["+", "-", "*", "/", "%"].includes(key)) {
    event.preventDefault();
    handleOperator(key);
  } else if (key === ".") {
    inputDecimal();
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    handleEquals();
  } else if (key === "Escape") {
    clearCalculator();
  } else if (key === "Backspace") {
    event.preventDefault();
    backspace();
  }
});