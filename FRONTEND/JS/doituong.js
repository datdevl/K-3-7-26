var SinhVien = {
    hoTen: "Lê Văn Đạt",
    diemTrungBinh: 9.8,
    lopHoc: "CNTT 19.07",
    dangDocThan: false,
    hienthongtin: function(){
        console.log("Tên: "+ this.hoTen);
        console.log("Lớp: "+ this.lopHoc);
        console.log("Điểm trung bình: "+this.diemTrungBinh);
        console.log("MSV: "+ this.MSV);
    },
};
SinhVien.hienthongtin();
// update dữ liệu
SinhVien.diemTrungBinh = 10;
SinhVien.MSV = 1971020090;
SinhVien.hienthongtin();
// xóa thuộc tính
delete SinhVien.dangDocThan;
SinhVien.hienthongtin();
