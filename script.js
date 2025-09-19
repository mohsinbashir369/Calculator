const display = document.getElementById("display");
const calculator = document.getElementById("calculator");

function showCalculator() {
  calculator.style.display = "block";
  window.scrollTo({ top: calculator.offsetTop, behavior: "smooth" });
}

function appendChar(char) {
  display.value += char;
}

function clearDisplay() {
  display.value = "";
}

function deleteChar() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value.replace("%", "/100")) || "";
  } catch {
    display.value = "Error";
  }
}

// Keyboard Support
document.addEventListener("keydown", (event) => {
  if ((event.key >= "0" && event.key <= "9") || "+-*/.%".includes(event.key)) {
    appendChar(event.key);
  } else if (event.key === "Enter") {
    calculate();
  } else if (event.key === "Backspace") {
    deleteChar();
  } else if (event.key === "Escape") {
    clearDisplay();
  }
});
