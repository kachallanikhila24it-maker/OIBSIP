
document.addEventListener("DOMContentLoaded", function () {

    const temperature = document.getElementById("temperature");
    const fromUnit = document.getElementById("fromUnit");
    const toUnit = document.getElementById("toUnit");
    const convertBtn = document.getElementById("convertBtn");
    const resetBtn = document.getElementById("resetBtn");
    const swapBtn = document.getElementById("swapBtn");
    const result = document.getElementById("result");
    const resultDescription = document.getElementById("resultDescription");

    // Convert any temperature into Celsius
    function toCelsius(value, unit) {
        if (unit === "Celsius") {
            return value;
        } else if (unit === "Fahrenheit") {
            return (value - 32) * 5 / 9;
        } else {
            return value - 273.15;
        }
    }

    // Convert Celsius into the selected unit
    function fromCelsius(value, unit) {
        if (unit === "Celsius") {
            return value;
        } else if (unit === "Fahrenheit") {
            return (value * 9 / 5) + 32;
        } else {
            return value + 273.15;
        }
    }

    // Convert button
    convertBtn.addEventListener("click", function () {

        if (temperature.value.trim() === "") {
            result.innerText = "Enter a value";
            resultDescription.innerText = "Please enter a temperature first.";
            return;
        }

        const value = Number(temperature.value);

        if (!Number.isFinite(value)) {
            result.innerText = "Invalid value";
            resultDescription.innerText = "Please enter a valid number.";
            return;
        }

        const celsius = toCelsius(value, fromUnit.value);

        if (celsius < -273.15) {
            result.innerText = "Invalid temperature";
            resultDescription.innerText = "Temperature cannot be below absolute zero.";
            return;
        }

        const converted = fromCelsius(celsius, toUnit.value);

        result.innerText = converted.toFixed(2) + " " +
            (toUnit.value === "Celsius" ? "°C" :
             toUnit.value === "Fahrenheit" ? "°F" : "K");

        resultDescription.innerText =
            value + " " + fromUnit.value +
            " converted to " + toUnit.value;

    });

    // Swap units
    swapBtn.addEventListener("click", function () {

        const temp = fromUnit.value;
        fromUnit.value = toUnit.value;
        toUnit.value = temp;

        result.innerText = "--";
        resultDescription.innerText = "Units swapped. Enter a value to convert.";
    });

    // Reset button
    resetBtn.addEventListener("click", function () {

        temperature.value = "";
        fromUnit.value = "Celsius";
        toUnit.value = "Fahrenheit";

        result.innerText = "--";
        resultDescription.innerText = "Your result will appear here";

    });

});
