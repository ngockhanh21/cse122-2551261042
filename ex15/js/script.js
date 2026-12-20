const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keypad = document.querySelector(".keypad");

let currentExpression = "12 + 8 × 3";
let justCalculated = false;

function updateDisplay(resultValue = null) {
    expressionEl.textContent = currentExpression || "0";
    if (resultValue !== null) {
        resultEl.textContent = resultValue;
    }
}

function appendParenthesis() {
    const openCount = (currentExpression.match(/\(/g) || []).length;
    const closeCount = (currentExpression.match(/\)/g) || []).length;
    const lastChar = currentExpression.trim().slice(-1);

    if (openCount > closeCount && /[0-9)]/.test(lastChar)) {
        currentExpression += ")";
    } else {
        if (justCalculated) {
            currentExpression = "";
            justCalculated = false;
        }
        currentExpression += "(";
    }
    updateDisplay();
}