var stopwatchTime = 0;
var stopwatchInterval = null;


function updateStopwatchDisplay() {
    var display = document.getElementById("timer-display");

    if (display !== null) {
        display.innerHTML = stopwatchTime + " seconds";
    }
}

function startStopwatch() {

    if (stopwatchInterval !== null) {
        return;
    }

    if (stopwatchTime >= 30) {
        return;
    }

    stopwatchInterval = window.setInterval(function () {
        stopwatchTime = stopwatchTime + 3;

        if (stopwatchTime >= 30) {
            stopwatchTime = 30;
            stopStopwatch();
        }

        updateStopwatchDisplay();
    }, 1000);
}


function stopStopwatch() {
    if (stopwatchInterval !== null) {
        window.clearInterval(stopwatchInterval);
        stopwatchInterval = null;
    }
}

function resetStopwatch() {
    stopStopwatch();
    stopwatchTime = 0;
    updateStopwatchDisplay();
}


document.addEventListener("DOMContentLoaded", function () {
    var startButton = document.getElementById("start-button");
    var stopButton = document.getElementById("stop-button");
    var resetButton = document.getElementById("reset-button");

    if (startButton !== null) {
        startButton.addEventListener("click", startStopwatch);
    }

    if (stopButton !== null) {
        stopButton.addEventListener("click", stopStopwatch);
    }

    if (resetButton !== null) {
        resetButton.addEventListener("click", resetStopwatch);
    }

    updateStopwatchDisplay();
});
