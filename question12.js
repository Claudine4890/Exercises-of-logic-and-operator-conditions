// Gym Membership


let age = 22;
let membershipPaid = true;
if (age >= 18 && membershipPaid) {
    console.log("User can access the gym");
} else if (age < 18) {
    console.log("Access denied: Age is below 18");
} else {
    console.log("Access denied: Membership is not paid");
}