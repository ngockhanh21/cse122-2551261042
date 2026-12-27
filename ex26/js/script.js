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

    const hoTen = document.getElementById("hoTen").value.trim();
    const maSv = document.getElementById("maSv").value.trim();
    const lop = document.getElementById("lop").value;
    const kyNang = getSelectedSkill();

    if (!hoTen || !maSv) {
        hideSuccessMessage();
        document.getElementById(!hoTen ? "hoTen" : "maSv").focus();
        return;
    }

    showSuccessMessage(hoTen, maSv, lop, kyNang);
};

const handleReset = () => {
    hideSuccessMessage();
};

form.addEventListener("submit", handleSubmit);
form.addEventListener("reset", handleReset);