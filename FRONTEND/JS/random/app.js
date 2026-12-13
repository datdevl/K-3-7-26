// tạo số ramdn
const soAn = Math.floor(Math.random() * 100) + 1;
// lấy phần tử
const inputE1 = document.getElementById("soDoan");
const KetQuaE1 = document.getElementById("KetQua");
// hàm kiểm tra
function kiemtra() {
    let so = Number(inputE1.value);
    if (!so) {
        KetQuaE1.innerText = "Vui lòng nhập số!";
        return;
    }
    if (so>soAn) {
        KetQuaE1.innerText = "Số của bạn lớn hơn!";
    } 
    else if (so<soAn) {
        KetQuaE1.innerText = "Số của bạn nhỏ hơn!";
    } 
    else {
        KetQuaE1.innerText = "Chính xác! Bạn quá đỉnh!";
    }
}