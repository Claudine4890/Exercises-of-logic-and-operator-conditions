// 5. Password Validation

let savedPassword = "admin123";
let inputPassword = "admin123";

switch (inputPassword) {
    case savedPassword:
        if (inputPassword === "admin123") {
            console.log("Access Granted: Passwords match, and input equals admin123.");
        } else {
            console.log("Access Granted: Passwords match.");
        }
        break;
    default:
        console.log("Access Denied: Passwords are NOT equal.");
}
