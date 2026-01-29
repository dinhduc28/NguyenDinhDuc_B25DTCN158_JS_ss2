// SỰ khác nhau giữa 2 toán tử so sánh: == và ===
// Toán tử == sẽ so sánh tương đối: chỉ so sánh giá trị ,không quan tâm đến kiểu dữ liệu
// Toán tử === so sánh tuyệt đối : so sánh cả giá trị và kiểu dữ liệu của một biến (nên dùng)
const vriable_1=10;
const vriable_2="10";

console.log("Sự khác nhau khi dùng ==; ",vriable_1==vriable_2);
console.log("Sự khác nhau khi dùng ===; ",vriable_1===vriable_2);

// sự khác nhau giữa toán tử so sánh :  != và !==
console.log("sự khác nhau với toán tử != ", vriable_1 != vriable_2);
// logic kiểm tra với !=
// 1. So sánh giá trị của 2 biến (Không quan tâm kiểu dữ liệu)==> lúc này kết quả true
// 2. Phủ định lại kết quả trên !true=false

console.log("sự khác nhau với toán tử !== ", vriable_1 !== vriable_2);
// Logic kiểm với với !==
// 1.So sánh giá trị và kiểu dữ liệu của 2 biến => Lúc này kết quả là false
// 2.Phủ định lại kết quả trên !false=>true


// Toán tử logic (&& - AND và || - OR )

// 1. Toán tử AND : Logic xử lý : Duyệt từ bên trái qua phải,nếu khối bên trái đúng thì tiếp tục duyệt 
// Duyệt đến lúc nào kết thức thì trả về khối cuối cùng
 const statement_1=(5>2) && 10>5 && 10;
 console.log("result_1 ",statement_1);
 
 // Toán tử OR:Logic xử lý: Duyệt từ trái qua phải nếu chỉ cần 1 điều kiện đúng thì sẽ lấy chính
 // Khối đó

 const statement_2=4||5>2 ||10;
 console.log("result_2 ",statement_2);

 // Câu lện rẽ nhánh 
 // 1 .Nếu có 1 điều kiện
  const myAge=17;
  if (myAge>=18){
    console.log("đủ tuổi lái xe");
    
  }

  // 2.Nếu có 2 điều kiện
   if (myAge>=18){
    console.log("đủ tuổi lái xe");
    
  }else{
    console.log("chưa đủ tuổi lái xe");
    
  }

  // 3. Nếu có từ 2 điều kiện trở lên ,và điều kiện phải năm trong khoảng

// if(){

// }else if (){

// }else(){}


// 4. Sử dụng switch-case thuonwgd được sử dụng trong trường hợp bộ điều kiện là phép so sánh 1 biến với 1 tập hợp
// các giá trị 


// Bài toán: Nhập và số để in ra thứ trong tuần

const day =3;

switch (day) {
    case 2:
        console.log("thứ hai");
        
        
        break;
    case 3:
        console.log("thứ ba");
        
        
        break;
    case 4:
        console.log("thứ tư");
        
        
        break;
    case 5:
        console.log("thứ năm");
        
        
        break;
    case 6:
        console.log("thứ sau");
        
        
        break;
    case 7:
        console.log("thứ bảy");
        
        
        break;

    default:
        console.log("giá trị không hợp lệ");
        
        break;
}
 
// In ra tên quyền: cho các quyền sau :admin( quản trị viên), user( người dùng) ;
// customer( khách hàng), employee( Nhân viên)

let name = prompt("Nhập tên quyền (admin, user, customer, employee):");

switch (royName) {
    case "admin":
        console.log("Quản trị viên");
        
        
        break;
    case "user":
        console.log("Người dùng");
        
        
        break;
    case "customer":
        console.log("khách hàng");
        
        
        break;
    case "employee":
        console.log("nhân viên");
        
        
        break;

    default:
        console.log("quyền không hợp lệ");
        
        break;
}

