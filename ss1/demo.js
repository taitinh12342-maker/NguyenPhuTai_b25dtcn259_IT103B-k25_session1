// Cách khai báo biến: var(trước năm 2015 đến nay), let, const(từ 2015 đến nay)
// Các kiểu đặt tên biến: camel case (userName), snack case (user_name) pascal case (UserName)
//1. Từ khóa var
var userName = "Nguyễn Văn A";

console.log("Giá trị của userName: ", userName)

// Tiêu chí khai báo lại(có)
var userName = "Lê Văn B"
console.log("Giá trị của userName sau khi khai báo lại: ",userName);

// Tiêu chí gán lại cho giá trị(có)
userName = "Nguyễn Văn C"
console.log("Giá trị của userName sau khi gán lại: ",userName);

//Phạm vi của biến (global - Toàn cục)

//Cơ chế hoisting- Có thể sử dụng biến trước khi khai báo
age=10;
console.log("age: ",age);//sử dụng

var age=20;

//2. Từ khóa let
let address="Thanh Xuân, Hà Nội";
console.log("Giá trị của biến address=", address);

// 2.1 Khai báo báo lại(không)
// let address="none";

// 2.2 Gán lại giá trị(có)
address="Cầu Giấy, Hà Nội"
console.log("Giá trị của address sau khi gán lại: ",address);

// 2.3 Phạm vi của biến(block)

// 2.4 Cơ chế hoisting (có-tuy nhiên biến được lưu trữ trong TDZ)
// console.log("email", email);
// let email="nva@gmail.com"

// 3. Từ khóa const
const gender="Name"

// 3.1 Khai báo báo lại(không)

// 3.2 Gán lại giá trị(có)

// 3.3 Phạm vi của biến (block)

// 3.4 Cơ chế hoisting (có-Tương tự như let)

// Các kiểu dữ liệu cơ bản trong Javascript
// number, string, boolean, null, underfined, NaN

let firstNumber = 10
let secondNumber = 30

console.log(firstNumber + "+" + secondNumber + "=",firstNumber + secondNumber);
console.log(firstNumber + "-" + secondNumber + "=",firstNumber - secondNumber);
console.log(firstNumber + "*" + secondNumber + "=",firstNumber * secondNumber);
console.log(firstNumber + "/" + secondNumber + "=",firstNumber / secondNumber);
console.log(firstNumber + "%" + secondNumber + "=",firstNumber % secondNumber);


// 4. Kiểu dữ liệu chuỗi
let positionName = "Giám đốc"
let departmentName = "Phòng Marketing"

// Output: Vị trí: Giám đốc - Phòng ban: Phòng Marketing
console.log("Vị trí: ", positionName + "-" + "Phòng ban: ",departmentName);

// Lấy ra chiều dài của 1 chuỗi
console.log("Chiều dài của phòng Marketing: ",departmentName.length);


// Template string: Kí tự ``
 console.log(`Vị trí: ${positionName.toUpperCase()} - Phòng ban: ${departmentName.toLowerCase()}`);

// 5. Kiểu dữ liệu boolean (true/false)

// 6. Kiểu dữ liệu null (được sử dụng khi 1 biến được khai báo nhưng chưa xác định được giá trị của nó là gì, nên gán là null

// 7. Kiểu dữ liệu underfined (được sử dụng khi 1 biến được khai báo nhưng chưa được gán giá trị)
let email;
console.log("Email: ",email);

//8. Kiểu dữ liệu NaN
// console.log("Result: ", 10 / "abc");
// //nhập xuất dữ liệu(lấy dữ liệu từ người dùng)
// let phoneNumber=prompt("vui lòng nhập sdt");
// console.log("pohonenumber:",typeof phoneNumber)
// //xuất dữ liệu theo dạng hộp thoại
// alert("xin chào các bạn")
//lấy xác nhận từ người dùng
let isconfirm= confirm("bạn có muốn đăng xuất không");
console.log("isconfirm",isconfirm);
//chuuyeenr đổi dữ liệu tường ninh
//số sang chuỗi
let thirdNumber=20;
// console.log("kiểu dữ liệu",string(thirdNumber))
console.log("kiểu dữ liệu:",thirdNumber.toString());
//chuỗi sang số
let numberString="234";
console.log("kết quả chuyển đổi:",+numberString);
//chuyển đổi từ 1 giá trị cụ thẻ thành kiểu boolean
console.log("kết quả chuyển đổi:",Boolean(1));//true
console.log("kết quả chuyển đổi:",Boolean(0));//false
console.log("kết quả chuyển đổi:",Boolean(""));//false
console.log("kết quả chuyển đổi:",Boolean(null));//false
console.log("kết quả chuyển đổi:",Boolean(undefined));//false
console.log("kết quả chuyển đổi:",Boolean(NaN));//false
console.log("kết quả chuyển đổi:",Boolean(false));//false
//đói tượng math
console.log("PI:",Math.PI);
console.log("số ramdom:",Math.random());//0ddeens 1
console.log("làm tròn trên",Math.ceil(2.1));//3
console.log("làm tròn dưới:",Math.floor(2.9));//2
console.log("làm tròn khi thập phân>=5:",Math.round(2.5));//3