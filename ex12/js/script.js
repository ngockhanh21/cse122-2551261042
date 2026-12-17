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

function isValidDate(day, month, year) {
    if (
        !Number.isInteger(day) ||
        !Number.isInteger(month) ||
        !Number.isInteger(year)
    ) {
        return false;
    }

    if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
        return false;
    }

    const candidate = new Date(year, month - 1, day);
    return (
        candidate.getFullYear() === year &&
        candidate.getMonth() === month - 1 &&
        candidate.getDate() === day
    );
}

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
});

function renderCalendar(day, month, year) {
    const selectedDate = new Date(year, month - 1, day);
    const weekdayLabel = weekdayFormatter.format(selectedDate);

    calYear.textContent = year;
    calMonth.textContent = `Tháng ${month}`;
    calDay.textContent = String(day).padStart(2, "0");
    calWeekday.textContent = weekdayLabel.charAt(0).toUpperCase() + weekdayLabel.slice(1);
}

calendarForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const day = Number(inputDay.value);
    const month = Number(inputMonth.value);
    const year = Number(inputYear.value);

    if (!isValidDate(day, month, year)) {
        errorMessage.textContent = "Ngày, tháng hoặc năm không hợp lệ. Vui lòng kiểm tra lại.";
        return;
    }

    errorMessage.textContent = "";
    renderCalendar(day, month, year);
});

updateGreeting();
renderCalendar(
    Number(inputDay.value),
    Number(inputMonth.value),
    Number(inputYear.value)
);