// 13. Phone Battery

let battery = 15;

if (battery === 0) {
    console.log("Battery is dead (0).");
} else if (battery === 100) {
    console.log("Battery is fully charged at exactly 100.");
} else if (battery < 20) {
    console.log("Low battery! Battery is below 20.");
} else {
    console.log("Battery percentage is fine.");
}

