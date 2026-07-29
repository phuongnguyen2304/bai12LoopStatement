function processTransactions(transactions) {
    console.log("==================================");
    console.log("Danh sách giao dịch:", transactions);

    // nhiệm vụ 1
    // dùng for tính tổng tiền nhận vào
    let totalIncome = 0;
    for (let i = 0; i < transactions.length; i++) {
        if (transactions[i] <= 0) {
            continue; // bỏ qua giao dch âm
        }
        totalIncome += transactions[i];

    }
    console.log("Tổng tiền nhận vào:", totalIncome);

    // nhiệm vụ 2
    // dùng while tìm giao dịch >10000
    let hasFraud = false;
    let index = 0;
    while (index < transactions.length) {
        if (transactions[index] > 10000) {
            hasFraud = true;
            console.log("Phát hiện giao dịch đáng ngờ:", transactions[index]);
            break;
        }
        index++;
    }
    console.log("Có giao dịch gian lận:", hasFraud);

    // nhiệm vụ 3
    // dùng do while thử kết nối tối đa 3 lần
    let attempts = 0;
    let isSuccess = false;
    do {
        attempts++;
        isSuccess = Math.random() > 0.8;
        console.log("Lần thử", attempts, "=>", isSuccess ? "Thành công" : "Thất bại");
    }while (!isSuccess && attempts < 3);
    console.log("Kết nối thành công:", isSuccess);
    console.log("Số lần thử:", attempts);
}

// test case 1
const transactions1 = [150, -50, 200, -10, 500, 15000, -200, 300];
processTransactions(transactions1);

// test case 2
// toàn số âm
const transactions2 = [-100, -500, -50, -1];
processTransactions(transactions2);

// test case 3
// mảng rỗng
const transactions3 = [];
processTransactions(transactions3);