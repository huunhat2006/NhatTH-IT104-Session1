const a = 5;
const arr = [1, 2, 3];

try {
    a = 10;
} catch (error) {
    console.log("Lỗi khi đổi giá trị a:", error.message);
}

arr.push(4);
console.log("Mảng sau khi thêm phần tử:", arr);
