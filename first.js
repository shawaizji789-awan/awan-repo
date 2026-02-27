const display = document.getElementById('display');

function appendToDisplay(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    // Yeh safe evaluation ke liye Function constructor use karta hai
    const result = Function('"use strict";return (' + display.value + ')')();
    display.value = Number.isFinite(result) ? result : "Error";
  } catch (err) {
    display.value = "Error";
  }
}