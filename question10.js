// Hospital  Emergency


let temperature = 40;
let heartRate = 55;
if (temperature > 39 && heartRate < 60) {
    console.log("Both conditions are true: Emergency!");
} else if (temperature > 39) {
    console.log("Only temperature is above 39");
} else if (heartRate < 60) {
    console.log("Only heart rate is below 60");
} else {
    console.log("Patient is stable");
}