var fortunes = [
    "Success comes from regular practice and patience.",
    "A small improvement every day creates a big result.",
    "Your hard work will create new opportunities.",
    "Do not be afraid to learn from your mistakes.",
    "A positive mind can make a difficult task easier.",
    "Today is a good day to learn something new.",
    "Your future depends on the work you do today.",
    "Good things happen when preparation meets opportunity.",
    "Be patient because meaningful progress takes time.",
    "Confidence grows when you continue trying."
];


function displayRandomFortune() {
    var fortuneText = document.getElementById("fortune-text");

    if (fortuneText === null) {
        return;
    }

    var randomIndex;
    var previousIndex = -1;

    try {
        previousIndex = parseInt(
            sessionStorage.getItem("previousFortune"),
            10
        );
    } catch (error) {
        previousIndex = -1;
    }

    randomIndex = Math.floor(Math.random() * fortunes.length);

    if (!isNaN(previousIndex) && fortunes.length > 1) {
        while (randomIndex === previousIndex) {
            randomIndex = Math.floor(
                Math.random() * fortunes.length
            );
        }
    }

    fortuneText.innerHTML = fortunes[randomIndex];

    /* Save the current fortune number */
    try {
        sessionStorage.setItem(
            "previousFortune",
            randomIndex.toString()
        );
    } catch (error) {
        /* The fortune will still work without storage */
    }
}

/* Change the fortune box style */
function changeFortuneStyle(styleNumber) {
    var fortuneBox = document.getElementById("fortune-box");
    var fortuneText = document.getElementById("fortune-text");

    if (fortuneBox === null || fortuneText === null) {
        return;
    }

    if (styleNumber === 1) {
        fortuneBox.style.backgroundColor = "#d6eaf8";
        fortuneBox.style.borderColor = "#21618c";
        fortuneText.style.color = "#154360";
        fortuneText.style.fontFamily =
            "Arial, Helvetica, sans-serif";
        fortuneText.style.fontSize = "18px";
    } else if (styleNumber === 2) {
        fortuneBox.style.backgroundColor = "#d5f5e3";
        fortuneBox.style.borderColor = "#1e8449";
        fortuneText.style.color = "#145a32";
        fortuneText.style.fontFamily = "Georgia, serif";
        fortuneText.style.fontSize = "19px";
    } else if (styleNumber === 3) {
        fortuneBox.style.backgroundColor = "#ebdef0";
        fortuneBox.style.borderColor = "#7d3c98";
        fortuneText.style.color = "#512e5f";
        fortuneText.style.fontFamily = "Verdana, sans-serif";
        fortuneText.style.fontSize = "20px";
    } else if (styleNumber === 4) {
        fortuneBox.style.backgroundColor = "#fdebd0";
        fortuneBox.style.borderColor = "#ca6f1e";
        fortuneText.style.color = "#784212";
        fortuneText.style.fontFamily =
            "Trebuchet MS, sans-serif";
        fortuneText.style.fontSize = "19px";
    }
}

document.addEventListener("DOMContentLoaded", function () {
    var blueButton =
        document.getElementById("fortune-style-one");

    var greenButton =
        document.getElementById("fortune-style-two");

    var purpleButton =
        document.getElementById("fortune-style-three");

    var orangeButton =
        document.getElementById("fortune-style-four");

    displayRandomFortune();

    if (blueButton !== null) {
        blueButton.addEventListener("click", function () {
            changeFortuneStyle(1);
        });
    }

    if (greenButton !== null) {
        greenButton.addEventListener("click", function () {
            changeFortuneStyle(2);
        });
    }

    if (purpleButton !== null) {
        purpleButton.addEventListener("click", function () {
            changeFortuneStyle(3);
        });
    }

    if (orangeButton !== null) {
        orangeButton.addEventListener("click", function () {
            changeFortuneStyle(4);
        });
    }
});

