// Sử dụng lệnh prompt() để nhập lần lượt các thông tin sau và lưu vào các biến:
// - Tên người dùng (Ví dụ: "Nguyen Van A")

// - Vai trò (Nhập một trong các từ: "admin", "student", "guest")

// - Số dư tài khoản thẻ (Ví dụ: "50000" hoặc để rỗng/0 nếu hết tiền)

// - Trạng thái thẻ thư viện (Nhập "true" nếu đang hoạt động, hoặc để rỗng/nhập khác để coi như bị khóa)

// - Số ngày quá hạn trả sách (Ví dụ: 0 là đúng hạn, 5 là quá hạn 5 ngày)

 let Name= prompt ("Nhập tên người dùng: ");

 let roLe= prompt("Nhập vai trò (admin,student,guest)");

 let accountBalance= prompt ("nhập số dư tài khoản: ");

 let status=prompt("Trạng thái thẻ thư viện: ");

 let paymentDeadline= prompt ("ngày phải sách: ");

//  Kiểm tra quyền truy cập dựa vào biến Vai trò (cần chuẩn hóa về chữ thường trước khi check):
// - Nếu là "admin": In ra "Chào Admin, bạn có toàn quyền hệ thống".

// - Nếu là "student": In ra "Chào sinh viên, bạn có thể mượn sách".

// - Nếu là "guest": In ra "Chào khách, bạn chỉ có thể đọc tại chỗ".

// - Trường hợp khác (default): In ra "Lỗi: Vai trò không hợp lệ!".

let resultRole=roLe.toLowerCase();

switch (roLe) {
    case "admin":
        console.log("Chào Admin, bạn có toàn quyền hệ thống");
        
        
        break;
    case "student":
        console.log("Chào sinh viên, bạn có thể mượn sách");
        
        
        break;
    case "guest":
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        
        
        break;
   
    default:
        console.log("Lỗi: Vai trò không hợp lệ!");
        
        break;
}

// Kiểm tra điều kiện mượn sách:
// Người dùng CHỈ ĐƯỢC PHÉP mượn sách khi thỏa mãn các điều kiện sau:

// - Tên người dùng không được để trống (Gợi ý: Kiểm tra Truthy/Falsy).

// - Vai trò phải là "student" HOẶC "admin".

// - Số dư tài khoản phải lớn hơn 0 VÀ Trạng thái thẻ phải là true (Hoạt động).

// Nếu đủ điều kiện: In ra "ĐƯỢC PHÉP MƯỢN SÁCH".

// Nếu không đủ điều kiện: In ra "YÊU CẦU BỊ TỪ CHỐI" và ghi rõ lý do (nếu có thể).



if( Name &&  accountBalance>0 &&  status)













// Tính phí phạt trả muộn dựa vào số ngày quá hạn:
// - Nếu số ngày <= 0: Không phạt. In ra "Cảm ơn bạn đã trả đúng hạn".

// - Nếu số ngày từ 1 đến 5 ngày: Phạt 5.000đ/ngày.

// - Nếu số ngày từ 6 đến 10 ngày: Phạt 10.000đ/ngày.

// - Nếu số ngày > 10 ngày: Phạt 200.000đ (cố định) và in thêm cảnh báo "TÀI KHOẢN BỊ KHÓA".


let fine = 0;

if (paymentDeadline <= 0) {
    console.log("Cảm ơn bạn đã trả đúng hạn");
} 
else if (paymentDeadline >= 1 && paymentDeadline <= 5) {
    fine = paymentDeadline * 5000;
    console.log(`Phí phạt: ${fine.toLocaleString()}đ`);
} 
else if (paymentDeadline >= 6 && paymentDeadline <= 10) {
    fine = paymentDeadline * 10000;
    console.log(`Phí phạt: ${fine.toLocaleString()}đ`);
} 
else {
    fine = 200000;
    console.log(`Phí phạt: ${fine.toLocaleString()}đ`);
    console.log("⚠️ TÀI KHOẢN BỊ KHÓA");
}


 