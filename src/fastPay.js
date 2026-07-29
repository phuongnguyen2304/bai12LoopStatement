let transactions = [
    {id: "T1", userId: "U01", amount: 500, status: "completed"},
    {id: "T2", userId: "U02", amount: 200, status: "pending"},
    {id: "T3", userId: "U01", amount: 500, status: "completed"}, // trùng T1
    {id: "T4", userId: "U03", amount: 150, status: "pending"}
];

// yêu cầu 1
// sửa lỗi Infinite loop
function processPending(data) {
    let i = 0;
    while (i < data.length) {
        if (data[i].status === "pending") {
            console.log("Đang xử lý giao dịch: ", data[i].id);
        }
        // luôn tăng i để vòng lặp tiến về điều kiện dừng
        i++;
    }
    console.log("Hoàn thành xử lý giao dịch.");
}

// yêu cầu 2
// tối ưu vòng lặp lồng nhau

function findDuplicates(data) {
    let duplicateIds = [];
    let loopCount = 0;
    for (let i = 0; i < data.length - 1; i++){
        // chỉ duyệt các phần tử phía sau i
        for (let j = i + 1; j < data.length; j++){
            loopCount++;

            if (
                data[i].userId === data[j].userId && data[i].amount === data[j].amount
            ){
                if (!duplicateIds.includes(data[i].id)) {
                    duplicateIds.push(data[i].id);
                }
                if (!duplicateIds.includes(data[j].id)) {
                    duplicateIds.push(data[j].id);
                }
            }
        }
    }
    console.log("Số vòng lặp sau tối ưu:", loopCount);
    return duplicateIds;
}

// test
console.log("===== XỬ LÝ GIAO DỊCH =====");
processPending(transactions);

// stress test
// sinh 10.000 giao dịch
function generateTransactions(size) {
    let arr = [];
    for (let i = 0; i < size; i++) {
        arr.push({
            id: "T" + i, userId: "U" + Math.floor(Math.random() * 5000), amount: Math.floor(Math.random() * 1000), status: Math.random() > 0.5 ? "completed" : "pending"
        });
    }
    // thêm khoảng 10 cặp trùng
    for (let i = 0; i < 10; i++) {
        arr.push({
            id: "D" + i, userId: "U_DUP_" + i, amount: 999, status: "completed"
        });

        arr.push({
            id: "D" + (i + 10), userId: "U_DUP_" + i, amount: 999, status: "completed"
        });
    }
    return arr;
}

let bigData = generateTransactions(10000);
console.time("Thời gian chạy");
let result = findDuplicates(bigData);
console.timeEnd("Thời gian chạy");
console.log("Số giao dịch trùng: ", result.length);

// hhsgsysys