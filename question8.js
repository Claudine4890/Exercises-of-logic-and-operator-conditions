// 8. Electricity Usage

let unitsUsed = 140;

if (unitsUsed === 0) {
    console.log("Units are 0. No usage recorded.");
} else if (unitsUsed <= 50) {
    console.log("Usage is below or equal to 50.");
} else if (unitsUsed > 100) {
    console.log("Alert: Units used are above 100.");
} else {
    console.log("Standard usage tier.");
}
