// dữ liệu ban đầu
let patientData = [
    {id: "P001", name: "Nguyen Van A", status: "stable", age: 45, heartRate: 80},
    {id: "P002", name: "Tran Thi B", status: "critical", age: 60, heartRate: 130},
    {id: "P003", name: "Le Van C", status: "stable", age: 30, heartRate: 75},
    {id: "P004", name: "Pham Thi D", status: "critical", age: 72, heartRate: 45}
];

// yêu cầu 1: thuật toán tìm kiếm
function findPatienById(dataArray, targetId) {
    for (let i = 0; i < dataArray.length; i++) {
        if (dataArray[i].id === targetId) {
            return dataArray[i];
        }
    }
    return null;
}

// yêu cầu 2: thuật toán lọc
function filterCriticalPatients(dataArray) {
    let result = [];
    for (let i = 0; i < dataArray.length; i++){
        if (dataArray[i] . status === "critical"){
            result.push(dataArray[i]);
        }
    }
    return result;
}

// yêu cầu 3: thuật toán thống kê
function calculateHospitalStats(dataArray) {
    let criticalCount = 0;
    let totalHeartRate = 0;
    let validHeartRate = 0;

    for (let i = 0; i < dataArray.length; i++) {
        if (dataArray[i].status === "critical") {
            criticalCount++;
        }
        if (dataArray[i].heartRate !== null && dataArray[i].heartRate !== undefined) {
            totalHeartRate += dataArray[i].heartRate;
            validHeartRate++;

        }
    }
    let averageHeartRate = 0;
    if (validHeartRate > 0) {
        averageHeartRate = totalHeartRate / validHeartRate;
    }
    let criticalPercentage = 0;
    if (dataArray.length > 0) {
        criticalPercentage = (criticalCount / dataArray.length) * 100;
    }

    return {
        totalPatients: dataArray.length,
        criticalPatients: criticalCount,
        criticalPercentage: criticalPercentage.toFixed(2) + "%",
        averageHeartRate: averageHeartRate.toFixed(2)
    };
}
// kiểm thử ban đầu
console.log("===== TIM KIEM =====");
console.log(findPatientById(patientData, "P002"));

console.log("===== LOC BENH NHAN NGUY KICH =====");
console.log(filterCriticalPatients(patientData));

console.log("===== THONG KE =====");
console.log(calculateHospitalStats(patientData));

// chứng minh tính động
// thêm 2 bệnh nhân mới
patientData.push(
    {
        id: "P005",
        name: "Hoang Van E",
        status: "critical",
        age: 55,
        heartRate: 110
    }
);

patientData.push(
    {
        id: "P006",
        name: "Do Thi F",
        status: "stable",
        age: 40,
        heartRate: 82
    }
);

console.log("===== SAU KHI THEM DU LIEU =====");

console.log(patientData);

console.log("===== TIM KIEM P005 =====");
console.log(findPatientById(patientData, "P005"));

console.log("===== DANH SACH CRITICAL =====");
console.log(filterCriticalPatients(patientData));

console.log("===== THONG KE MOI =====");
console.log(calculateHospitalStats(patientData));