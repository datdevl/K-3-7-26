const KetQuaE1 = document.getElementById("KetQua");
// lấy input lên
const tenE1 = document.getElementById("ten");

// lấy input tuổi
const tuoiE1 = document.getElementById("tuoi");

// lấy thẻ kết quả
function cong() {
    let ten = tenE1.value;
    let tuoi = Number(tuoiE1.value);

    KetQuaE1.innerText = "Xin chào " + ten + " " + tuoi + " tuổi!";
}