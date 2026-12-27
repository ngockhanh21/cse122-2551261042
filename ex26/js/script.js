const form = document.getElementById("frmClb");
const resultBox = document.getElementById("ketQua");

const getSelectedSkill = () => {
    const checked = form.querySelector('input[name="kn"]:checked');
    return checked ? checked.value : "Chưa chọn";
};