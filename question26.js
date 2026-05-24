// 26. Restaurant Table Reservation

let tablesAvailable = 4;
let customers = 2;

if (tablesAvailable > 0 && tablesAvailable >= customers) {
    console.log("Tables are available! Reservation can proceed.");
} else {
    console.log("Reservation unavailable. Restaurant is currently full.");
}
