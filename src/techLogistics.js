// nhiệm vụ 1 fix Infinite Loop
function syncOrders() {
    let attempts = 0;
    const maxAttempts = 5;
    console.log("=== ĐỒNG BỘ ĐƠN HÀNG ===");

    while (attempts < maxAttempts) {
        let networkError = true;
        if (networkError) {
            console.log(`Lỗi mạng lần ${attempts + 1}, thử lại...`);
            attempts++;
            continue;
        }
        console.log("Đồng bộ thành công!");
        break;
    }
    console.log("Đã dừng sau 5 lần thử./n");

}
syncOrders();

// nhiệm vụ 2 tối ưu Nested Loop
function findDuplicateOrders(orders) {
    let duplicates = [];
    let iterations = 0;
    for (let i = 0; i < orders.length; i++){
        // chỉ kiểm tra các phần tử phía sau
        for (let j = i + 1; j < orders.length; j++) {
            iterations++;

            if (orders[i] === orders[j]) {
                if (!duplicates.includes(orders[i])) {
                    duplicates.push(orders[i]);
                }
                // đã tìm thấy phần tử trùng
                break;
            }
        }
    }
    console.log("Tổng số bước lặp (Mới):", iterations);
    return duplicates;
}

const dummyOrders = [
    "VN123",
    "VN456",
    "VN789",
    "VN123",
    "VN999",
    "VN456"
];

console.log("Đơn hàng trùng:");
console.log(findDuplicateOrders(dummyOrders));

// stress test
function generateOrders(size) {
    let orders = [];
    for (let i = 0; i < size; i++) {
        // tạo nhiều mã bị trùng
        orders.push("VN" + Math.floor(Math.random() * 10000));
    }
    return orders;

}

const bigOrders = generateOrders(20000);

console.log("\n===== PERFORMANCE TEST =====");

console.time("Test");

findDuplicateOrders(bigOrders);

console.timeEnd("Test");