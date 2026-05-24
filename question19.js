// 19. Fuel Station

let fuelAvailable = 100;
let fuelNeeded = 40;

if (fuelAvailable > 0 && !(fuelNeeded > fuelAvailable)) {
    console.log("Fuel station transaction validated. Enough fuel exists.");
} else {
    console.log("Fuel request failed. Station might be empty.");
}

