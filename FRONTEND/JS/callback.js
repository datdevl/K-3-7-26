// 1. Hàm callback (hàm được gọi lại)
function Callback(ten) {                
    console.log("Xin chào: " + ten); 
}

// 2. Hàm cấp cao (nhận callback làm tham số)
function chaoNam(hamCallback) {         
    // Kiểm tra xem tham số truyền vào có phải là hàm không
    if (typeof hamCallback === "function") { 
        hamCallback("Nam"); // Gọi hàm callback và truyền đối số "Nam"
    }
}

// 3. Thực thi
chaoNam(Callback); // Kết quả: "Xin chào: Nam"
