// 1. ATM Withdrawal

let balance = 50000;
let withdrawAmount = 10000;

if (balance === 0) {
    console.log("Your balance is exactly 0. Cannot withdraw.");
} else if (withdrawAmount > balance) {
    console.log("Withdrawal amount is greater than your balance. Transaction denied.");
} else {
    console.log("Withdrawal processed successfully.");
}
