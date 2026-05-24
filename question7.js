// 7. Bus Seat Booking

let availableSeats = 20;
let requestedSeats = 5;

if (availableSeats === 0) {
    console.log("The bus is completely full.");
} else if (!(requestedSeats > availableSeats)) {
    console.log("Seats are available! Requested seats are NOT more than available seats.");
} else {
    console.log("Booking rejected. Not enough seats.");
}
