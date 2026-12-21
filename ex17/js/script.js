const registerForm = document.getElementById("register-form");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");

const fullNameFeedback = document.getElementById("full-name-feedback");
const emailFeedback = document.getElementById("email-feedback");
const passwordFeedback = document.getElementById("password-feedback");
const confirmPasswordFeedback = document.getElementById("confirm-password-feedback");
const formStatus = document.getElementById("form-status");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldState(inputEl, feedbackEl, isValid, message) {
    inputEl.classList.toggle("is-valid", isValid);
    inputEl.classList.toggle("is-invalid", !isValid);
    inputEl.setAttribute("aria-invalid", String(!isValid));

    feedbackEl.classList.toggle("is-valid", isValid);
    feedbackEl.classList.toggle("is-invalid", !isValid);
    feedbackEl.textContent = isValid ? "✓ Hợp lệ" : `✗ ${message}`;
}

function validateFullName() {
    const value = fullNameInput.value.trim();
    if (!value) {
        setFieldState(fullNameInput, fullNameFeedback, false, "Họ và tên không được để trống");
        return false;
    }
    if (value.length < 2) {
        setFieldState(fullNameInput, fullNameFeedback, false, "Họ và tên phải có ít nhất 2 ký tự");
        return false;
    }
    setFieldState(fullNameInput, fullNameFeedback, true);
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
        setFieldState(emailInput, emailFeedback, false, "Email không được để trống");
        return false;
    }
    if (!value.includes("@")) {
        setFieldState(emailInput, emailFeedback, false, "Email không hợp lệ (thiếu ký tự @)");
        return false;
    }
    if (!EMAIL_REGEX.test(value)) {
        setFieldState(emailInput, emailFeedback, false, "Email không hợp lệ (thiếu tên miền)");
        return false;
    }
    setFieldState(emailInput, emailFeedback, true);
    return true;
}

function validatePassword() {
    const value = passwordInput.value;
    if (value.length < 6) {
        setFieldState(passwordInput, passwordFeedback, false, "Mật khẩu phải có ít nhất 6 ký tự");
        return false;
    }
    setFieldState(passwordInput, passwordFeedback, true);
    return true;
}

function validateConfirmPassword() {
    const confirmValue = confirmPasswordInput.value;
    const passwordValue = passwordInput.value;

    if (!confirmValue) {
        setFieldState(confirmPasswordInput, confirmPasswordFeedback, false, "Vui lòng nhập lại mật khẩu");
        return false;
    }
    if (confirmValue !== passwordValue) {
        setFieldState(confirmPasswordInput, confirmPasswordFeedback, false, "Mật khẩu xác nhận không khớp");
        return false;
    }
    setFieldState(confirmPasswordInput, confirmPasswordFeedback, true);
    return true;
}

fullNameInput.addEventListener("input", validateFullName);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", function () {
    validatePassword();
    if (confirmPasswordInput.value.length > 0) {
        validateConfirmPassword();
    }
});
confirmPasswordInput.addEventListener("input", validateConfirmPassword);

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const isNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();

    if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid) {
        formStatus.textContent = "✓ Đăng ký tài khoản thành công!";
    } else {
        formStatus.textContent = "";
    }
});