
function convertTemperature() {
    let temp = Number(document.getElementById("temperature").value);
    let input = document.getElementById("temperature").value;
    let unit = document.getElementById("unit").value;
    let error = document.getElementById("error");

    error.innerHTML = "";

    if (input.trim() === "" || !Number.isFinite(temp)) {
        error.innerHTML = "Please enter a valid temperature!";
        return;
    }

    if (
        (unit === "C" && temp < -273.15) ||
        (unit === "F" && temp < -459.67) ||
        (unit === "K" && temp < 0)
    ) {
        error.innerHTML = "Temperature cannot be below absolute zero!";
        return;
    }

    let c, f, k;

    if (unit === "C") {
        c = temp;
        f = (temp * 9/5) + 32;
        k = temp + 273.15;
    } 
    else if (unit === "F") {
        c = (temp - 32) * 5/9;
        f = temp;
        k = c + 273.15;
    } 
    else {
        k = temp;
        c = temp - 273.15;
        f = (c * 9/5) + 32;
    }

    document.getElementById("celsius").innerHTML =
        "Celsius: " + c.toFixed(2) + " °C";

    document.getElementById("fahrenheit").innerHTML =
        "Fahrenheit: " + f.toFixed(2) + " °F";

    document.getElementById("kelvin").innerHTML =
        "Kelvin: " + k.toFixed(2) + " K";
}
