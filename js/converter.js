/* Convert the entered weight */
function convertWeight() {
    var weightInput = document.getElementById("weight-input");
    var conversionType = document.getElementById("conversion-type");
    var resultText = document.getElementById("conversion-result");

    var weight = parseFloat(weightInput.value);
    var convertedWeight;

    if (isNaN(weight)) {
        resultText.innerHTML = "Please enter a valid number.";
        return;
    }

    if (weight < 0) {
        resultText.innerHTML = "Weight cannot be negative.";
        return;
    }

    if (conversionType.value === "kg-to-pound") {
        convertedWeight = weight * 2.2046;

        resultText.innerHTML =
            weight.toFixed(2) +
            " kilograms = " +
            convertedWeight.toFixed(2) +
            " pounds";
    } else {
        convertedWeight = weight * 0.4536;

        resultText.innerHTML =
            weight.toFixed(2) +
            " pounds = " +
            convertedWeight.toFixed(2) +
            " kilograms";
    }
}

/* Connect the button to the conversion function */
document.addEventListener("DOMContentLoaded", function () {
    var convertButton = document.getElementById("convert-button");

    if (convertButton) {
        convertButton.addEventListener("click", convertWeight);
    }
});