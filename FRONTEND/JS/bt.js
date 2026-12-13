var ngonngulaptrinh = ["C","C++","Javascript"];

console.log();
console.log(ngonngulaptrinh)
console.log(ngonngulaptrinh.length);//in ra do dai mang
//vong lap
for (i=0; i<ngonngulaptrinh.length;i++){
    console.log(ngonngulaptrinh[i]);
}
ngonngulaptrinh.push("PHP"); // push theem phan tu vao cuoi mang
//vong lap
for (i=0; i<ngonngulaptrinh.length;i++){
    console.log(ngonngulaptrinh[i]);
}
// XOAS PHAN TU C++
ngonngulaptrinh.splice(1,1);
for (i=0; i<ngonngulaptrinh.length;i++){
    console.log(ngonngulaptrinh[i]);
}
