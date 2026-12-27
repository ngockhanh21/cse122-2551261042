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