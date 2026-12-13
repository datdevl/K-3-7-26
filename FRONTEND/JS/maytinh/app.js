// lấy input
const aE1 = document.getElementById("a");
const bE1 = document.getElementById("b");
const KetQuaE1 = document.getElementById("KetQua");
// hàm lấy số 
function getValues() {
    let a = Number(aE1.value);
    let b = Number(bE1.value);
    if (isNaN(a) || isNaN(b)) { // kiểm tra nếu ko phải à số not a num
        KetQuaE1.innerText = "Vui lòng nhập đủ 2 số!";
        return null;
    }
    return { a, b };
}
// cộng
function cong() {
    let v = getValues();
    if (!v) return;
    KetQuaE1.innerText = "Kết quả: " + (v.a + v.b);
}
// trừ
function tru() {
    let v = getValues();
    if (!v) return;
    KetQuaE1.innerText = "Kết quả: " + (v.a - v.b);
}
// nhân
function nhan() {
    let v = getValues();
    if (!v) return;
    KetQuaE1.innerText = "Kết quả: " + (v.a * v.b);
}
// chia
function chia() {
    let v = getValues();
    if (!v) return;
    if (v.b === 0) {
        KetQuaE1.innerText = "Không thể chia cho 0!";
        return;
    }
    KetQuaE1.innerText = "Kết quả: " + (v.a/v.b);
}