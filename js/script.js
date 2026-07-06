document.addEventListener("DOMContentLoaded", function () {
    var locationText = document.getElementById("page-location");
    var modifiedText = document.getElementById("last-modified");

    if (locationText) {
        locationText.innerHTML =
            "Page location: " + window.location.href;
    }

    if (modifiedText) {
        modifiedText.innerHTML =
            "Last modified: " + document.lastModified;
    }
});