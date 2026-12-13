// đề 1
var oto = {
    hangxe: "Honda",
    mausac: "Den",
    sx: 2025,
    giaxe: 9999,
    cout:function(){
        console.log("Hãng xe: "+ this.hangxe);
        console.log("Màu: "+ this.mausac);
        console.log("Năm sản xuất: "+this.sx);
        console.log("Tiền: "+ this.giaxe);
        console.log("_______");
    },
};
oto.cout();
// đề 2-3
var listOto = ["HonDa","Vinfast","BMW"];
for (i=0;i<listOto.length;i++){
    console.log(listOto[i]);
    console.log("_______");
}
// đề 4
listOto.push("Ford");
for (i=0;i<listOto.length;i++){
    console.log(listOto[i]);
}
console.log("_______");
// đề 5
listOto.splice(1,1);
for (i=0;i<listOto.length;i++){
    console.log(listOto[i]);
}
console.log("________");