const h1Img = document.getElementById("h1");
const h2Img = document.getElementById("h2");
const m1Img = document.getElementById("m1");
const m2Img = document.getElementById("m2");
const s1Img = document.getElementById("s1");
const s2Img = document.getElementById("s2");

const colons = document.querySelectorAll(".colon");
const greetingText = document.getElementById("greeting-text");

function setDigitImage(imgElement, digit) {
    const fileName = String(digit).padStart(2, "0");
    imgElement.src = `images/${fileName}.gif`;
    imgElement.alt = String(digit);
}

function updateGreeting(hour) {
    if (hour < 12) {
        greetingText.textContent = "Chào buổi sáng";
    } else if (hour < 18) {
        greetingText.textContent = "Chào buổi chiều";
    } else {
        greetingText.textContent = "Chào buổi tối";
    }
}