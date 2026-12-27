const form = document.getElementById("frmClb");
const resultBox = document.getElementById("ketQua");

const getSelectedSkill = () => {
    const checked = form.querySelector('input[name="kn"]:checked');
    return checked ? checked.value : "Chưa chọn";
};

const showSuccessMessage = (hoTen, maSv, lop, kyNang) => {
    resultBox.textContent =
        `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    resultBox.classList.remove("d-none");
};

const hideSuccessMessage = () => {
    resultBox.classList.add("d-none");
    resultBox.textContent = "";
};

const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        hideSuccessMessage();
        return;
    }

    const hoTenInput = document.getElementById("hoTen");
    const maSvInput = document.getElementById("maSv");
    const hoTen = hoTenInput.value.trim();
    const maSv = maSvInput.value.trim();
    const lop = document.getElementById("lop").value;
    const kyNang = getSelectedSkill();

    if (!hoTen) {
        hideSuccessMessage();
        hoTenInput.setCustomValidity("Vui lòng nhập họ và tên hợp lệ.");
        hoTenInput.reportValidity();
        hoTenInput.setCustomValidity("");
        return;
    }

    if (!maSv) {
        hideSuccessMessage();
        maSvInput.setCustomValidity("Vui lòng nhập mã sinh viên hợp lệ.");
        maSvInput.reportValidity();
        maSvInput.setCustomValidity("");
        return;
    }

    showSuccessMessage(hoTen, maSv, lop, kyNang);
};

const handleReset = () => {
    hideSuccessMessage();
};

form.addEventListener("submit", handleSubmit);
form.addEventListener("reset", handleReset);