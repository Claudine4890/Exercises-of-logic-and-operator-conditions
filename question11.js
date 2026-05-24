// 11. Mobile Data Bundle

let dataBalance = 500;

if (dataBalance === 0) {
    console.log("Data balance is empty (0).");
} else if (dataBalance < 100) {
    console.log("Data balance is critical, below 100.");
} else if (dataBalance > 1000) {
    console.log("Data balance is healthy, greater than 1000.");
} else {
    console.log("Data balance is stable.");

}       