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

function evaluateExpression(expr) {
    const normalized = expr
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")
        .replace(/\s+/g, "");

    if (!normalized) return "0";

    if (!/^[0-9+\-*/%.()]+$/.test(normalized)) {
        throw new Error("Biểu thức không hợp lệ");
    }

    const compute = new Function(`"use strict"; return (${normalized});`);
    const value = compute();

    if (typeof value !== "number" || !Number.isFinite(value)) {
        throw new Error("Không thể chia cho 0");
    }

    return String(Number(value.toFixed(10)));
}

function appendValue(value) {
    const isOperator = ["+", "−", "×", "÷", "%"].includes(value);

    if (justCalculated) {
        currentExpression = isOperator ? resultEl.textContent : "";
        justCalculated = false;
    }

    if (isOperator) {
        currentExpression += ` ${value} `;
    } else {
        currentExpression += value;
    }
    updateDisplay();
}

function clearAll() {
    currentExpression = "";
    justCalculated = false;
    updateDisplay("0");
}

function calculateResult() {
    try {
        const answer = evaluateExpression(currentExpression);
        updateDisplay(answer);
        justCalculated = true;
    } catch (error) {
        resultEl.textContent = "Lỗi";
        justCalculated = true;
    }
}

keypad.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;

    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === "clear") {
        clearAll();
    } else if (action === "paren") {
        appendParenthesis();
    } else if (action === "equals") {
        calculateResult();
    } else if (value !== undefined) {
        appendValue(value);
    }
});

document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        appendValue(key);
    } else if (key === "+") {
        appendValue("+");
    } else if (key === "-") {
        appendValue("−");
    } else if (key === "*") {
        appendValue("×");
    } else if (key === "/") {
        event.preventDefault();
        appendValue("÷");
    } else if (key === "%") {
        appendValue("%");
    } else if (key === "(" || key === ")") {
        currentExpression += key;
        updateDisplay();
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculateResult();
    } else if (key === "Backspace") {
        currentExpression = currentExpression.trimEnd().slice(0, -1);
        updateDisplay();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        clearAll();
    }
});