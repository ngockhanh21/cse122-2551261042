const calendarForm = document.getElementById("calendar-form");
const inputDay = document.getElementById("input-day");
const inputMonth = document.getElementById("input-month");
const inputYear = document.getElementById("input-year");

const calYear = document.getElementById("cal-year");
const calMonth = document.getElementById("cal-month");
const calDay = document.getElementById("cal-day");
const calWeekday = document.getElementById("cal-weekday");
const greetingText = document.getElementById("greeting-text");
const errorMessage = document.getElementById("error-message");

function updateGreeting() {
    const currentHour = new Date().getHours();

    if (currentHour < 12) {
        greetingText.textContent = "Chào buổi sáng!";
    } else if (currentHour < 18) {
        greetingText.textContent = "Chào buổi chiều!";
    } else {
        greetingText.textContent = "Chào buổi tối!";
    }
}