// dữ liệu mẫu
let orderList = [
    {id: 101, amount: 150000, status: "pending" },
    {id: 102, amount: 200000, status: "pending"},
    {id: 103, amount: 50000, status: "pending"},
    {id: 104, amount: -10000, status: "pending"}, // dữ liệu lỗi
    null,
    {id: 105, amount: 120000, status: "pending"}

];

let driversAvailable = 2;

// yêu cầu 1
// tính tổng doanh thu bằng for
function calculateTotal(orders) {
    let total = 0;
    for (let i = 0; i < orders.length; i++) {
        // bỏ qua phần tử null
        if (orders[i] == null) {
            continue;
        }

        // bỏ qua đơn hàng lỗi
        if (orders[i].amount <= 0) {
            console.log("Bỏ qua đơn lỗi: ", orders[i].id);
            continue;
        }
        total += orders[i].amount;
    }
    return total;
}

// yêu cầu 2
// dùng while phân bổ đơn hàng
function assignOrders(orders) {
    let index = 0;
    while (index < orders.length && driversAvailable > 0) {
        let order = orders[index];
        if (order == null) {
            index++;
            continue;
        }
            if (order.amount <= 0){
                console.log("Đơn không hợp lệ: ", order.id);
                index++;
                continue;
            }
            if (order.status === "pending") {
                order.status = "processing";
                driversAvailable--;
                console.log("Đã phân đơn", order.id, "Tài xế còn: ", driversAvailable);

                if (driversAvailable === 0) {
                    console.log("Đã hết tài xế. ");
                    break;
                }
            }
            index ++;
    }
}

// yêu cầu 3
// retry bằng do-while
function fetchOrders(data) {
    let retryCount = 0;
    let maxRetry = 3;
    let success = false;
    do {
        retryCount ++;
        console.log("Lần thử: ", retryCount);
        if (data.length > 0){
            console.log("Đọc dữ liệu thành công! ");
            success = true;

        }else {
            console.log("Không có dữ liệu. Thử lại...");
        }

    }while (!success && retryCount < maxRetry);
    if (!success) {
        console.log("Đã retry 3 lần nhưng vẫn thất bại");
    }
    return success;
}
// sinh 50 đơn hàng test
function generateOrders() {
    let list = [];
    for (let i = 1; i <= 50; i++) {
        if (i === 8) {
            list.push(null);
        }else if (i === 18) {
            list.push({
                id: 1,
                amount: -50000,
                status: "pending"
                }

            );
        }else {
            list.push({
                id: i,
                amount: Math.floor(Math.random() * 250000) + 50000,
                status: "pending"
            });
        }
    }
    return list;
}

let bigOrderList = generateOrders();

// chạy chương trình
console.log("========== YÊU CẦU 1 ==========");
console.log("Tổng doanh thu:", calculateTotal(bigOrderList), "VNĐ");
console.log("");
console.log("========== YÊU CẦU 2 ==========");
driversAvailable = 5;
assignOrders(bigOrderList);
console.log("");
console.log("========== YÊU CẦU 3 ==========");
fetchOrders(bigOrderList);
console.log("");
console.log("========== TEST MẢNG RỖNG ==========");
fetchOrders([]);

