let studentsString = "Quý, Nam, Lan, Hùng, Nam";
console.log("Chuỗi ban đầu là: ",studentsString);

let students = studentsString.split(", "); 
console.log("Mảng ban đầu là: ",students);

console.log("Mảng sau khi đảo ngược là: ",students.reverse());

let searchName = "Lan";
let includes = students.includes(searchName);
if(includes){
    console.log("Tên Lan tồn tại trong mảng");
}else{
    console.log("Tên Lan không tồn tại trong mảng");
}

let searchName1 = "Nam";
let indexOf = students.indexOf(searchName1);
if(indexOf === -1){
    console.log("Không tìm thấy tên Nam trong mảng");
}else{
    console.log(`Vị trí của tên Nam trong mảng là ${indexOf}`);
}
