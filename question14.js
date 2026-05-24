// Hotel booking


let roomsAvailable = 12;
let roomsRequested = 3;
if (roomsAvailable === 0) {
    console.log("The hotel is full");
} else if (roomsRequested <= roomsAvailable) {
    console.log("Rooms are available and requested rooms can be booked");
} else {
    console.log("Rooms are available but not enough for your request");
}