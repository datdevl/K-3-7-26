const API_URL="http://localhost:3000/students";
const studentTable=document.getElementById("studentTable");
const studentForm=document.getElementById("studentForm");
const reloadBtn=document.getElementById("reloadBtn");
const maSinhVien=document.getElementById("maSinhVien");
const tuoi=document.getElementById("tuoi");
const chuyenNganh=document.getElementById("chuyenNganh");
const diemTB=document.getElementById("diemTrungBinh");

// lấy list sinh viên từ api
async function getStudents(){
    try{
        const response=await fetch(API_URL);
        if(!response.ok){
            throw new Error("Không thể lấy dữ liệu sinh viên");
        }
        const students=await response.json();
        renderStudents(students);
    } 
    catch(error){
        console.error("Lỗi:", error);
        alert("Có lỗi xảy ra khi tải danh sách sinh viên!");
    }
}

function renderStudents(students){
    studentTable.innerHTML="";
    students.forEach(student=>{
        const row=document.createElement("tr");
        row.innerHTML=`
            <td>${student.maSinhVien}</td>
            <td>${student.tuoi}</td>
            <td>${student.chuyenNganh}</td>
            <td>${student.diemTrungBinh}</td>
            <td><button class="delete-btn" onclick="deleteStudent('${student.id}')">Xóa</button></td>
        `;
        studentTable.appendChild(row);
    });
}
